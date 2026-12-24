"use client";

import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import {
  Clapperboard,
  Download,
  Loader2,
  AlertCircle,
  RefreshCw,
  Square,
  Volume2,
  VolumeX,
  Scissors,
  CheckCircle2,
  Gauge,
} from "lucide-react";
import { Dropzone } from "@/components/layout/Dropzone";
import { formatBytes, formatSavedPercent, downloadBlob, sanitizeFilename } from "@/lib/format";

type VideoPresetId = "whatsapp" | "balanced" | "hd" | "ultra" | "custom";

interface VideoPreset {
  id: VideoPresetId;
  label: string;
  desc: string;
  maxHeight: number; // 0 = original
  fps: number;
  bitrateMbps: number;
}

const PRESETS: VideoPreset[] = [
  {
    id: "whatsapp",
    label: "WhatsApp / Small",
    desc: "480p · 24fps · 0.9 Mbps",
    maxHeight: 480,
    fps: 24,
    bitrateMbps: 0.9,
  },
  {
    id: "balanced",
    label: "Balanced HD",
    desc: "720p · 30fps · 1.8 Mbps",
    maxHeight: 720,
    fps: 30,
    bitrateMbps: 1.8,
  },
  {
    id: "hd",
    label: "Crisp 1080p",
    desc: "1080p · 30fps · 3.5 Mbps",
    maxHeight: 1080,
    fps: 30,
    bitrateMbps: 3.5,
  },
  {
    id: "ultra",
    label: "Ultra Compact",
    desc: "360p · 15fps · 0.45 Mbps",
    maxHeight: 360,
    fps: 15,
    bitrateMbps: 0.45,
  },
];

function formatDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function pickSupportedMime(): { mimeType: string; ext: "mp4" | "webm"; label: string } {
  const candidates: Array<{ mimeType: string; ext: "mp4" | "webm"; label: string }> = [
    { mimeType: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", ext: "mp4", label: "MP4 (H.264)" },
    { mimeType: "video/mp4;codecs=avc1", ext: "mp4", label: "MP4 (H.264)" },
    { mimeType: "video/mp4", ext: "mp4", label: "MP4" },
    { mimeType: "video/webm;codecs=vp9,opus", ext: "webm", label: "WebM (VP9)" },
    { mimeType: "video/webm;codecs=vp8,opus", ext: "webm", label: "WebM (VP8)" },
    { mimeType: "video/webm", ext: "webm", label: "WebM" },
  ];
  if (typeof MediaRecorder === "undefined") {
    return { mimeType: "video/webm", ext: "webm", label: "WebM" };
  }
  for (const c of candidates) {
    if (MediaRecorder.isTypeSupported(c.mimeType)) {
      return c;
    }
  }
  return { mimeType: "", ext: "webm", label: "WebM" };
}

interface CaptureVideoEl extends HTMLVideoElement {
  captureStream?: () => MediaStream;
  mozCaptureStream?: () => MediaStream;
}

export function VideoCompressorTool() {
  const [file, setFile] = useState<File | null>(null);
  const [origUrl, setOrigUrl] = useState<string | null>(null);
  const [meta, setMeta] = useState({ width: 0, height: 0, duration: 0 });

  const [presetId, setPresetId] = useState<VideoPresetId>("balanced");
  const [maxHeight, setMaxHeight] = useState(720);
  const [fps, setFps] = useState(30);
  const [bitrateMbps, setBitrateMbps] = useState(1.8);
  const [muteAudio, setMuteAudio] = useState(false);

  // Trim
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);

  // Runtime
  const [compressing, setCompressing] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [statusText, setStatusText] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Result
  const [outBlob, setOutBlob] = useState<Blob | null>(null);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outFormat, setOutFormat] = useState<{ ext: "mp4" | "webm"; label: string }>({
    ext: "webm",
    label: "WebM",
  });

  const supportedFormat = useMemo(() => {
    if (typeof window === "undefined") {
      return { mimeType: "video/webm", ext: "webm" as const, label: "WebM" };
    }
    return pickSupportedMime();
  }, []);

  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const cancelRef = useRef(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const urlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      cancelRef.current = true;
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const handleSelectFile = useCallback((files: File[]) => {
    const f = files[0];
    if (!f) return;
    if (!f.type.startsWith("video/") && !/\.(mp4|webm|mov|m4v|mkv|ogv)$/i.test(f.name)) {
      setError("Please select a valid MP4, WebM, MOV, or M4V video file.");
      return;
    }
    setError(null);
    setOutBlob(null);
    setOutUrl(null);
    setProgressPct(0);

    const url = URL.createObjectURL(f);
    urlsRef.current.push(url);
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.onloadedmetadata = () => {
      setFile(f);
      setOrigUrl(url);
      const dur = Number.isFinite(probe.duration) ? probe.duration : 0;
      setMeta({ width: probe.videoWidth, height: probe.videoHeight, duration: dur });
      setTrimStart(0);
      setTrimEnd(Number(dur.toFixed(1)));
    };
    probe.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Your browser could not decode this video format. Try MP4 (H.264) or WebM.");
    };
    probe.src = url;
  }, []);

  const applyPreset = (preset: VideoPreset) => {
    setPresetId(preset.id);
    setMaxHeight(preset.maxHeight);
    setFps(preset.fps);
    setBitrateMbps(preset.bitrateMbps);
  };

  // Output dimensions preserving aspect ratio & even pixel sizes
  const targetDims = useMemo(() => {
    if (!meta.width || !meta.height) return { w: 0, h: 0 };
    if (maxHeight === 0 || meta.height <= maxHeight) {
      return {
        w: meta.width % 2 === 0 ? meta.width : meta.width - 1,
        h: meta.height % 2 === 0 ? meta.height : meta.height - 1,
      };
    }
    const scale = maxHeight / meta.height;
    const rawW = Math.round(meta.width * scale);
    const rawH = Math.round(maxHeight);
    return {
      w: Math.max(2, rawW % 2 === 0 ? rawW : rawW - 1),
      h: Math.max(2, rawH % 2 === 0 ? rawH : rawH - 1),
    };
  }, [meta.width, meta.height, maxHeight]);

  const effectiveDuration = Math.max(0.5, (trimEnd || meta.duration) - trimStart);
  const estimatedBytes = useMemo(() => {
    const audioBps = muteAudio ? 0 : 96_000;
    const videoBps = bitrateMbps * 1_000_000;
    return Math.round(((videoBps + audioBps) / 8) * effectiveDuration);
  }, [bitrateMbps, muteAudio, effectiveDuration]);

  const handleCancel = () => {
    cancelRef.current = true;
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      try {
        recorderRef.current.stop();
      } catch {
        // ignore
      }
    }
  };

  const handleCompress = async () => {
    if (!file || !origUrl) return;
    if (typeof MediaRecorder === "undefined") {
      setError("Your browser does not support MediaRecorder video compression.");
      return;
    }

    cancelRef.current = false;
    setError(null);
    setOutBlob(null);
    setOutUrl(null);
    setCompressing(true);
    setProgressPct(1);
    setStatusText("Preparing local video encoder…");

    const sourceVideo = document.createElement("video") as CaptureVideoEl;
    sourceVideo.src = origUrl;
    sourceVideo.playsInline = true;
    sourceVideo.preload = "auto";
    sourceVideo.crossOrigin = "anonymous";
    // Keep muted on element when using Web Audio capture so it doesn't blast speakers
    sourceVideo.muted = muteAudio;

    let audioCtx: AudioContext | null = null;
    let rafId = 0;

    try {
      await new Promise<void>((resolve, reject) => {
        sourceVideo.onloadeddata = () => resolve();
        sourceVideo.onerror = () => reject(new Error("Failed to load video frames."));
      });

      const outW = targetDims.w || sourceVideo.videoWidth || 640;
      const outH = targetDims.h || sourceVideo.videoHeight || 360;

      const canvas = previewCanvasRef.current || document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not initialize video canvas.");

      const canvasStream = canvas.captureStream(fps);
      const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];

      // Attach FULL-VOLUME audio cleanly without blasting speakers via Web Audio API
      if (!muteAudio) {
        try {
          audioCtx = new AudioContext();
          if (audioCtx.state === "suspended") {
            await audioCtx.resume();
          }
          const srcNode = audioCtx.createMediaElementSource(sourceVideo);
          const dest = audioCtx.createMediaStreamDestination();
          srcNode.connect(dest); // intentionally NOT connected to audioCtx.destination
          const audioTracks = dest.stream.getAudioTracks();
          if (audioTracks.length > 0) {
            tracks.push(...audioTracks);
          }
          sourceVideo.muted = false;
          sourceVideo.volume = 1;
        } catch {
          // Fallback: captureStream audio track if available
          try {
            if (sourceVideo.captureStream || sourceVideo.mozCaptureStream) {
              const vidStream = sourceVideo.captureStream
                ? sourceVideo.captureStream()
                : sourceVideo.mozCaptureStream!();
              const audioTracks = vidStream.getAudioTracks();
              if (audioTracks.length > 0) {
                tracks.push(...audioTracks);
              }
            }
          } catch {
            // Proceed video-only if browser blocks audio capture
          }
        }
      }

      const combinedStream = new MediaStream(tracks);
      const chosen = pickSupportedMime();
      const recorderOptions: MediaRecorderOptions = {
        videoBitsPerSecond: Math.round(bitrateMbps * 1_000_000),
      };
      if (!muteAudio) recorderOptions.audioBitsPerSecond = 96_000;
      if (chosen.mimeType) recorderOptions.mimeType = chosen.mimeType;

      const recorder = new MediaRecorder(combinedStream, recorderOptions);
      recorderRef.current = recorder;

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const startSec = Math.max(0, Math.min(trimStart, Math.max(0, meta.duration - 0.5)));
      const endSec = Math.min(meta.duration || 99999, Math.max(startSec + 0.5, trimEnd || meta.duration));
      const clipDuration = Math.max(0.5, endSec - startSec);

      sourceVideo.currentTime = startSec;
      await new Promise<void>((resolve) => {
        const onSeeked = () => {
          sourceVideo.removeEventListener("seeked", onSeeked);
          resolve();
        };
        sourceVideo.addEventListener("seeked", onSeeked);
        setTimeout(resolve, 600);
      });

      const drawFrame = () => {
        ctx.drawImage(sourceVideo, 0, 0, outW, outH);
      };
      drawFrame();

      const donePromise = new Promise<Blob>((resolve, reject) => {
        recorder.onstop = () => {
          const finalType = chosen.mimeType || recorder.mimeType || "video/webm";
          resolve(new Blob(chunks, { type: finalType }));
        };
        recorder.onerror = (e) => reject(e);
      });

      recorder.start(250);
      setStatusText(`Compressing locally to ${outW}×${outH} (${chosen.label})…`);

      await sourceVideo.play();

      const loop = () => {
        if (cancelRef.current || sourceVideo.ended || sourceVideo.currentTime >= endSec) {
          sourceVideo.pause();
          if (recorder.state !== "inactive") {
            recorder.stop();
          }
          return;
        }
        drawFrame();
        const elapsed = Math.max(0, sourceVideo.currentTime - startSec);
        const pct = Math.min(99, Math.round((elapsed / clipDuration) * 100));
        setProgressPct(pct);
        setStatusText(
          `Encoding ${formatDuration(elapsed)} / ${formatDuration(clipDuration)} (${pct}%) — keep tab active`
        );
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);

      const resultBlob = await donePromise;
      cancelAnimationFrame(rafId);

      if (cancelRef.current) {
        setStatusText("Compression cancelled.");
        setProgressPct(0);
        return;
      }

      const url = URL.createObjectURL(resultBlob);
      urlsRef.current.push(url);
      setOutBlob(resultBlob);
      setOutUrl(url);
      setOutFormat({ ext: chosen.ext, label: chosen.label });
      setProgressPct(100);
      setStatusText("Compression complete! Preview and download below.");
    } catch (err) {
      console.error(err);
      setError(
        "Compression failed on this video. Try switching to WebM-compatible Chrome/Edge or lowering resolution."
      );
    } finally {
      cancelAnimationFrame(rafId);
      sourceVideo.pause();
      if (audioCtx) {
        try {
          await audioCtx.close();
        } catch {
          // ignore
        }
      }
      recorderRef.current = null;
      setCompressing(false);
    }
  };

  const handleDownload = () => {
    if (!outBlob || !file) return;
    downloadBlob(
      outBlob,
      `${sanitizeFilename(file.name, "video")}-compressed.${outFormat.ext}`
    );
  };

  const savedPct = file && outBlob ? formatSavedPercent(file.size, outBlob.size) : 0;

  return (
    <div className="space-y-6">
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {!file ? (
        <Dropzone
          accept="video/mp4,video/webm,video/quicktime,video/*,.mp4,.webm,.mov,.m4v"
          title="Drop your MP4, MOV, or WebM video here"
          subtitle="Shrink videos for WhatsApp, Discord, email & websites directly in your browser. Zero upload wait, optional clip trimming."
          buttonLabel="Select Video"
          onFiles={handleSelectFile}
        />
      ) : (
        <div className="space-y-6">
          {/* File Summary */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#A5F3FC] bg-[#ECFEFF]/70 p-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#06B6D4] to-[#0284C7] text-white shadow-sm">
                <Clapperboard className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0F172A] truncate">{file.name}</p>
                <p className="text-xs text-[#0E7490]">
                  {formatBytes(file.size)} • {meta.width}×{meta.height} •{" "}
                  {formatDuration(meta.duration)} • Output: {supportedFormat.label}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={compressing}
              onClick={() => {
                setFile(null);
                setOrigUrl(null);
                setOutBlob(null);
                setOutUrl(null);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              New Video
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-4">
              {/* Presets */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-[#0891B2]" />
                  Compression Preset
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {PRESETS.map((p) => {
                    const active = presetId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={compressing}
                        onClick={() => applyPreset(p)}
                        className={`rounded-xl border p-3 text-left transition-all cursor-pointer disabled:opacity-60 ${
                          active
                            ? "border-[#0891B2] bg-[#ECFEFF] ring-1 ring-[#0891B2]"
                            : "border-[#E2E8F0] bg-white hover:border-[#67E8F9]"
                        }`}
                      >
                        <p className="text-xs font-bold text-[#0F172A]">{p.label}</p>
                        <p className="text-[11px] text-[#64748B] mt-0.5">{p.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Advanced Controls */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Resolution
                    </label>
                    <select
                      disabled={compressing}
                      value={maxHeight}
                      onChange={(e) => {
                        setPresetId("custom");
                        setMaxHeight(Number(e.target.value));
                      }}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                    >
                      <option value={0}>Original ({meta.height}p)</option>
                      <option value={1080}>1080p Full HD</option>
                      <option value={720}>720p HD</option>
                      <option value={480}>480p (Small)</option>
                      <option value={360}>360p (Ultra Small)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Frame Rate (FPS)
                    </label>
                    <select
                      disabled={compressing}
                      value={fps}
                      onChange={(e) => {
                        setPresetId("custom");
                        setFps(Number(e.target.value));
                      }}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                    >
                      <option value={30}>30 fps (Smooth)</option>
                      <option value={24}>24 fps (Balanced)</option>
                      <option value={15}>15 fps (Tiny Size)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#475569] mb-1">
                    <span>Video Bitrate</span>
                    <span className="text-[#0E7490]">{bitrateMbps.toFixed(2)} Mbps</span>
                  </div>
                  <input
                    type="range"
                    disabled={compressing}
                    min={0.3}
                    max={8}
                    step={0.1}
                    value={bitrateMbps}
                    onChange={(e) => {
                      setPresetId("custom");
                      setBitrateMbps(Number(e.target.value));
                    }}
                    className="w-full accent-[#0891B2]"
                  />
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    Output size: <strong>{targetDims.w}×{targetDims.h}</strong> • Est. file size:{" "}
                    <strong className="text-[#0F172A]">~{formatBytes(estimatedBytes)}</strong>
                  </p>
                </div>

                {/* Audio Toggle */}
                <button
                  type="button"
                  disabled={compressing}
                  onClick={() => setMuteAudio((v) => !v)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    muteAudio
                      ? "border-amber-200 bg-amber-50 text-amber-800"
                      : "border-[#E2E8F0] bg-white text-[#0F172A]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {muteAudio ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#10B981]" />}
                    {muteAudio ? "Audio Muted (Smaller File)" : "Keep Original Audio"}
                  </span>
                  <span className="text-[11px] opacity-75">Tap to toggle</span>
                </button>

                {/* Optional Trim */}
                {meta.duration > 1 && (
                  <div className="space-y-2 border-t border-[#E2E8F0] pt-3">
                    <p className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                      <Scissors className="h-3.5 w-3.5 text-[#0891B2]" />
                      Optional Trim ({formatDuration(effectiveDuration)} selected)
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#64748B] mb-1">
                          Start (sec)
                        </label>
                        <input
                          type="number"
                          disabled={compressing}
                          min={0}
                          max={Math.max(0, trimEnd - 0.5)}
                          step={0.5}
                          value={trimStart}
                          onChange={(e) =>
                            setTrimStart(
                              Math.max(0, Math.min(Number(e.target.value), trimEnd - 0.5))
                            )
                          }
                          className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#64748B] mb-1">
                          End (sec)
                        </label>
                        <input
                          type="number"
                          disabled={compressing}
                          min={trimStart + 0.5}
                          max={Number(meta.duration.toFixed(1))}
                          step={0.5}
                          value={trimEnd}
                          onChange={(e) =>
                            setTrimEnd(
                              Math.min(
                                meta.duration,
                                Math.max(Number(e.target.value), trimStart + 0.5)
                              )
                            )
                          }
                          className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Button */}
              {compressing ? (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-6 py-3.5 text-sm font-semibold text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
                >
                  <Square className="h-4 w-4 fill-current" />
                  Cancel Compression
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCompress}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0891B2] to-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0891B2]/25 hover:from-[#0E7490] hover:to-[#1D4ED8] transition-all cursor-pointer"
                >
                  <Clapperboard className="h-4 w-4" />
                  Compress Video Locally
                </button>
              )}
            </div>

            {/* Right: Live Preview / Encoding Monitor / Result */}
            <div className="lg:col-span-7 space-y-4">
              {compressing && (
                <div className="rounded-2xl border border-[#A5F3FC] bg-[#ECFEFF] p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#0E7490]">
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Encoding locally…
                    </span>
                    <span>{progressPct}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#06B6D4] to-[#2563EB] transition-all duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#0E7490]">{statusText}</p>
                </div>
              )}

              {/* Live encoding canvas (visible while compressing) */}
              <div className={compressing ? "block" : "hidden"}>
                <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-black flex items-center justify-center">
                  <canvas
                    ref={previewCanvasRef}
                    className="max-h-[420px] max-w-full object-contain"
                  />
                </div>
              </div>

              {/* Result Comparison */}
              {outBlob && outUrl && !compressing && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-center">
                      <p className="text-[11px] font-medium text-[#64748B]">Original</p>
                      <p className="mt-0.5 text-sm sm:text-base font-bold text-[#0F172A]">
                        {formatBytes(file.size)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-3.5 text-center">
                      <p className="text-[11px] font-medium text-[#065F46]">Compressed</p>
                      <p className="mt-0.5 text-sm sm:text-base font-bold text-[#047857]">
                        {formatBytes(outBlob.size)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#A5F3FC] bg-[#ECFEFF] p-3.5 text-center">
                      <p className="text-[11px] font-medium text-[#0E7490]">Saved</p>
                      <p className="mt-0.5 text-sm sm:text-base font-bold text-[#0891B2]">
                        {savedPct >= 0 ? `-${savedPct}%` : `+${Math.abs(savedPct)}%`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#047857]">
                    <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                    <span>
                      {savedPct > 0
                        ? `Compressed successfully as ${outFormat.label} — saved ${formatBytes(
                            file.size - outBlob.size
                          )}!`
                        : `Output is ${formatBytes(
                            outBlob.size
                          )}. Lower bitrate or resolution for a smaller file.`}
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-black">
                    <video
                      src={outUrl}
                      controls
                      className="block max-h-[380px] w-full object-contain"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#059669] transition-colors cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Download Compressed {outFormat.ext.toUpperCase()} ({formatBytes(outBlob.size)})
                  </button>
                </div>
              )}

              {/* Original Video Preview (before compression finishes) */}
              {!outUrl && !compressing && origUrl && (
                <div className="space-y-2">
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-black">
                    <video
                      src={origUrl}
                      controls
                      className="block max-h-[420px] w-full object-contain"
                    />
                  </div>
                  <p className="text-center text-xs text-[#64748B]">
                    Zero server uploads — compression runs locally via your browser&apos;s
                    hardware-accelerated encoder in roughly real time.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

