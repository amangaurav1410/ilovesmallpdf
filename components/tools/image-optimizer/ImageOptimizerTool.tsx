"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import JSZip from "jszip";
import {
  ImageIcon,
  GraduationCap,
  Lock,
  Unlock,
  Download,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Archive,
  Trash2,
  Loader2,
} from "lucide-react";
import { Dropzone } from "@/components/layout/Dropzone";
import { formatBytes, formatSavedPercent, downloadBlob, sanitizeFilename, uid } from "@/lib/format";

export type ImageOptimizerTab = "standard" | "exam";

const SOCIAL_PRESETS = [
  { id: "ig-post", label: "Instagram Post", w: 1080, h: 1080 },
  { id: "ig-story", label: "Story / Reel", w: 1080, h: 1920 },
  { id: "yt-thumb", label: "YouTube Thumbnail", w: 1280, h: 720 },
  { id: "li-banner", label: "LinkedIn Banner", w: 1584, h: 396 },
  { id: "blog", label: "Blog Featured", w: 1200, h: 630 },
];

const EXAM_PRESETS = [
  // SSC: recent notices capture the photo live; the signature is the upload.
  { id: "ssc-sig", label: "SSC Signature (10–20 KB)", w: 140, h: 60, maxKb: 20 },
  { id: "passport", label: "Passport (3.5×4.5 cm)", w: 413, h: 531, maxKb: 50 },
  { id: "sig-140", label: "Signature (140×60 px)", w: 140, h: 60, maxKb: 20 },
  { id: "ssc-photo", label: "SSC Photo if asked (50 KB)", w: 350, h: 450, maxKb: 50 },
  { id: "upsc-photo", label: "UPSC Photo (100 KB)", w: 550, h: 700, maxKb: 100 },
  { id: "upsc-sig", label: "UPSC Signature (50 KB)", w: 350, h: 150, maxKb: 50 },
  { id: "ibps-photo", label: "IBPS Photo 200×230 (50 KB)", w: 200, h: 230, maxKb: 50 },
  { id: "ibps-sig", label: "IBPS Signature 140×60 (20 KB)", w: 140, h: 60, maxKb: 20 },
  // NTA (NEET/JEE): photo commonly 10–200 KB, signature 10–100 KB — verify in the current bulletin.
  { id: "neet-jee-photo", label: "NEET/JEE Photo (200 KB)", w: 413, h: 531, maxKb: 200 },
  { id: "neet-jee-sig", label: "NEET/JEE Signature (100 KB)", w: 413, h: 177, maxKb: 100 },
];

interface BatchResult {
  id: string;
  name: string;
  origSize: number;
  blob: Blob;
  url: string;
  w: number;
  h: number;
  outName: string;
}

async function canvasToBlobAsync(
  canvas: HTMLCanvasElement,
  mime: string,
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Canvas encoding failed"))),
      mime,
      quality
    );
  });
}

function drawCoverOrFit(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  targetW: number,
  targetH: number,
  mode: "cover" | "contain",
  fillWhite: boolean
) {
  if (fillWhite) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, targetW, targetH);
  } else {
    ctx.clearRect(0, 0, targetW, targetH);
  }

  const srcRatio = img.naturalWidth / (img.naturalHeight || 1);
  const dstRatio = targetW / (targetH || 1);

  if (mode === "cover") {
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;
    if (srcRatio > dstRatio) {
      sw = img.naturalHeight * dstRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / dstRatio;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
  } else {
    const scale = Math.min(targetW / img.naturalWidth, targetH / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, (targetW - dw) / 2, (targetH - dh) / 2, dw, dh);
  }
}

function drawDopStrip(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  name: string,
  dateStr: string
) {
  const cleanName = name.trim().toUpperCase();
  const cleanDate = dateStr.trim();
  if (!cleanName && !cleanDate) return;

  const lines = [cleanName, cleanDate ? `DOP: ${cleanDate}` : ""].filter(Boolean);
  const stripH = Math.round(h * (lines.length === 2 ? 0.17 : 0.11));
  const yStart = h - stripH;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, yStart, w, stripH);
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = Math.max(1, Math.round(h / 400));
  ctx.beginPath();
  ctx.moveTo(0, yStart);
  ctx.lineTo(w, yStart);
  ctx.stroke();

  ctx.fillStyle = "#0F172A";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const fontSize = Math.max(9, Math.min(Math.round(stripH * (lines.length === 2 ? 0.34 : 0.48)), Math.round(w * 0.085)));
  ctx.font = `700 ${fontSize}px Helvetica, Arial, sans-serif`;

  if (lines.length === 2) {
    ctx.fillText(lines[0], w / 2, yStart + stripH * 0.33, w - 10);
    ctx.fillText(lines[1], w / 2, yStart + stripH * 0.72, w - 10);
  } else {
    ctx.fillText(lines[0], w / 2, yStart + stripH * 0.52, w - 10);
  }
}

export function ImageOptimizerTool({
  defaultTab = "standard",
}: {
  defaultTab?: ImageOptimizerTab;
}) {
  const [tab, setTab] = useState<ImageOptimizerTab>(defaultTab);
  const [error, setError] = useState<string | null>(null);

  // Batch Standard state
  const [batchFiles, setBatchFiles] = useState<Array<{ id: string; file: File; w: number; h: number }>>([]);
  const [batchResults, setBatchResults] = useState<BatchResult[]>([]);
  const [batchProcessing, setBatchProcessing] = useState(false);

  // Single Exam state
  const [file, setFile] = useState<File | null>(null);
  const [origUrl, setOrigUrl] = useState<string | null>(null);
  const [origDims, setOrigDims] = useState({ width: 0, height: 0 });
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Standard settings
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lockRatio, setLockRatio] = useState(true);
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");
  const [format, setFormat] = useState<"image/webp" | "image/jpeg" | "image/png">("image/webp");
  const [quality, setQuality] = useState(82);

  // Exam mode settings + Name/DOP Stamp
  const [examTargetKb, setExamTargetKb] = useState(50);
  const [examW, setExamW] = useState(413);
  const [examH, setExamH] = useState(531);
  const [examFit, setExamFit] = useState<"cover" | "contain">("cover");
  const [selectedExamPreset, setSelectedExamPreset] = useState("passport");
  const [enableDop, setEnableDop] = useState(false);
  const [dopName, setDopName] = useState("");
  const [dopDate, setDopDate] = useState("");

  // Exam output state
  const [outBlob, setOutBlob] = useState<Blob | null>(null);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outMeta, setOutMeta] = useState<{ w: number; h: number; qualityUsed: number } | null>(null);
  const prevOutUrlRef = useRef<string | null>(null);
  const batchUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = batchUrlsRef.current;
    return () => {
      if (prevOutUrlRef.current) URL.revokeObjectURL(prevOutUrlRef.current);
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const handleStandardFiles = useCallback(async (files: File[]) => {
    const valid = files.filter((f) => f.type.startsWith("image/"));
    if (valid.length === 0) {
      setError("Please upload valid PNG, JPG, or WebP images.");
      return;
    }
    setError(null);
    const items: Array<{ id: string; file: File; w: number; h: number }> = [];
    for (const f of valid) {
      const url = URL.createObjectURL(f);
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error("Invalid image"));
          el.src = url;
        });
        items.push({ id: uid("img"), file: f, w: img.naturalWidth, h: img.naturalHeight });
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    setBatchFiles((prev) => {
      const next = [...prev, ...items];
      if (prev.length === 0 && items[0]) {
        setOrigDims({ width: items[0].w, height: items[0].h });
        setWidth(items[0].w);
        setHeight(items[0].h);
      }
      return next;
    });
  }, []);

  const handleExamFile = useCallback((files: File[]) => {
    const f = files[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setError("Please upload a valid PNG, JPG, or WebP image.");
      return;
    }
    setError(null);
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setFile(f);
      setOrigUrl(url);
      setOrigDims({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Could not decode this image.");
    };
    img.src = url;
  }, []);

  // Process Batch Standard Queue
  const runBatchOptimize = useCallback(async () => {
    if (batchFiles.length === 0) {
      setBatchResults([]);
      return;
    }
    setBatchProcessing(true);
    try {
      const ext = format === "image/webp" ? "webp" : format === "image/png" ? "png" : "jpg";
      const results: BatchResult[] = [];

      for (const item of batchFiles) {
        const srcUrl = URL.createObjectURL(item.file);
        try {
          const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const el = new Image();
            el.onload = () => resolve(el);
            el.onerror = () => reject(new Error("Decode failed"));
            el.src = srcUrl;
          });
          const targetW =
            batchFiles.length === 1 && width > 0
              ? Math.max(1, Math.min(8000, Math.round(width)))
              : width > 0 && height > 0 && !lockRatio
              ? Math.max(1, Math.min(8000, Math.round(width)))
              : width > 0 && width !== origDims.width
              ? Math.max(1, Math.min(8000, Math.round(width)))
              : img.naturalWidth;
          const targetH =
            batchFiles.length === 1 && height > 0
              ? Math.max(1, Math.min(8000, Math.round(height)))
              : width > 0 && height > 0 && !lockRatio
              ? Math.max(1, Math.min(8000, Math.round(height)))
              : targetW !== img.naturalWidth
              ? Math.max(1, Math.round((targetW / img.naturalWidth) * img.naturalHeight))
              : img.naturalHeight;

          const canvas = document.createElement("canvas");
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d");
          if (!ctx) continue;
          drawCoverOrFit(ctx, img, targetW, targetH, fitMode, format === "image/jpeg");
          const blob = await canvasToBlobAsync(
            canvas,
            format,
            format === "image/png" ? undefined : quality / 100
          );
          const url = URL.createObjectURL(blob);
          batchUrlsRef.current.push(url);
          results.push({
            id: item.id,
            name: item.file.name,
            origSize: item.file.size,
            blob,
            url,
            w: targetW,
            h: targetH,
            outName: `${sanitizeFilename(item.file.name, "image")}-opt.${ext}`,
          });
        } finally {
          URL.revokeObjectURL(srcUrl);
        }
      }
      setBatchResults(results);
    } finally {
      setBatchProcessing(false);
    }
  }, [batchFiles, width, height, lockRatio, origDims.width, fitMode, format, quality]);

  useEffect(() => {
    if (tab !== "standard" || batchFiles.length === 0) return;
    const t = setTimeout(runBatchOptimize, 120);
    return () => clearTimeout(t);
  }, [tab, batchFiles, width, height, lockRatio, fitMode, format, quality, runBatchOptimize]);

  // Exam Mode Binary-Search Compression + Optional DOP Stamp
  useEffect(() => {
    if (tab !== "exam") return;
    const img = imgRef.current;
    if (!img || !file) return;
    let cancelled = false;

    const process = async () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const targetBytes = Math.max(5, examTargetKb) * 1024;
      let curW = Math.max(32, Math.round(examW || 413));
      let curH = Math.max(32, Math.round(examH || 531));
      let bestBlob: Blob | null = null;
      let bestQuality = 0.05;

      for (let attempt = 0; attempt < 5; attempt++) {
        canvas.width = curW;
        canvas.height = curH;
        drawCoverOrFit(ctx, img, curW, curH, examFit, true);
        if (enableDop) {
          drawDopStrip(ctx, curW, curH, dopName, dopDate);
        }

        const maxBlob = await canvasToBlobAsync(canvas, "image/jpeg", 0.96);
        if (maxBlob.size <= targetBytes) {
          bestBlob = maxBlob;
          bestQuality = 0.96;
          break;
        }

        let low = 0.05;
        let high = 0.95;
        let found: Blob | null = null;
        let foundQ = 0.05;

        for (let step = 0; step < 9; step++) {
          const mid = (low + high) / 2;
          const candidate = await canvasToBlobAsync(canvas, "image/jpeg", mid);
          if (candidate.size <= targetBytes) {
            found = candidate;
            foundQ = mid;
            low = mid;
          } else {
            high = mid;
          }
        }

        if (found) {
          bestBlob = found;
          bestQuality = foundQ;
          break;
        }

        bestBlob = await canvasToBlobAsync(canvas, "image/jpeg", 0.05);
        bestQuality = 0.05;
        curW = Math.max(32, Math.round(curW * 0.85));
        curH = Math.max(32, Math.round(curH * 0.85));
      }

      if (cancelled || !bestBlob) return;
      const nextUrl = URL.createObjectURL(bestBlob);
      if (prevOutUrlRef.current) URL.revokeObjectURL(prevOutUrlRef.current);
      prevOutUrlRef.current = nextUrl;
      setOutBlob(bestBlob);
      setOutUrl(nextUrl);
      setOutMeta({ w: curW, h: curH, qualityUsed: Math.round(bestQuality * 100) });
    };

    const timer = setTimeout(process, 80);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [file, tab, examTargetKb, examW, examH, examFit, enableDop, dopName, dopDate]);

  const handleDownloadBatchZip = async () => {
    if (batchResults.length === 0) return;
    const zip = new JSZip();
    for (const r of batchResults) {
      zip.file(r.outName, r.blob);
    }
    const zipBlob = await zip.generateAsync({ type: "blob" });
    downloadBlob(zipBlob, "ilovesmallpdf-optimized-images.zip");
  };

  const applySocialPreset = (w: number, h: number) => {
    setLockRatio(false);
    setWidth(w);
    setHeight(h);
    setFitMode("cover");
  };

  const applyExamPreset = (p: (typeof EXAM_PRESETS)[number]) => {
    setSelectedExamPreset(p.id);
    setExamW(p.w);
    setExamH(p.h);
    setExamTargetKb(p.maxKb);
    setExamFit(p.id.includes("sig") ? "contain" : "cover");
    if (p.id.includes("sig")) setEnableDop(false);
  };

  const totalBatchOrig = batchResults.reduce((s, r) => s + r.origSize, 0);
  const totalBatchOpt = batchResults.reduce((s, r) => s + r.blob.size, 0);
  const batchSavedPct = formatSavedPercent(totalBatchOrig, totalBatchOpt);
  const underExamLimit = tab === "exam" && outBlob ? outBlob.size <= examTargetKb * 1024 : true;

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-1.5 max-w-xl mx-auto">
        <button
          type="button"
          onClick={() => setTab("standard")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            tab === "standard"
              ? "bg-white text-[#7C3AED] shadow-sm"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          <ImageIcon className="h-4 w-4 shrink-0" />
          Batch Optimizer &amp; Resizer
        </button>
        <button
          type="button"
          onClick={() => setTab("exam")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            tab === "exam"
              ? "bg-white text-[#7C3AED] shadow-sm"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          <GraduationCap className="h-4 w-4 shrink-0" />
          Exam Photo &amp; Signature (+ DOP)
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ---------------- STANDARD BATCH MODE ---------------- */}
      {tab === "standard" && (
        <div className="space-y-5">
          <Dropzone
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            multiple
            compact={batchFiles.length > 0}
            title={
              batchFiles.length > 0
                ? "Add more images to batch queue"
                : "Drop one or multiple PNG, JPG, or WebP images"
            }
            subtitle="Resize with social media presets, convert to WebP/JPEG/PNG, and download individually or as a ZIP."
            buttonLabel="Select Image(s)"
            onFiles={handleStandardFiles}
          />

          {batchFiles.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Settings */}
              <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
                <div>
                  <p className="text-xs font-bold text-[#0F172A] mb-2">Social Media Presets</p>
                  <div className="flex flex-wrap gap-1.5">
                    {SOCIAL_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => applySocialPreset(p.w, p.h)}
                        className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#334155] hover:border-[#7C3AED] hover:text-[#7C3AED] cursor-pointer"
                      >
                        {p.label} ({p.w}×{p.h})
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setLockRatio(true);
                        setWidth(origDims.width);
                        setHeight(origDims.height);
                      }}
                      className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#64748B] hover:border-[#7C3AED] cursor-pointer"
                    >
                      Original
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-11 gap-2 items-end">
                  <div className="col-span-5">
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={8000}
                      value={width}
                      onChange={(e) => {
                        const w = Math.max(1, Number(e.target.value));
                        setWidth(w);
                        if (lockRatio && origDims.width > 0) {
                          setHeight(Math.max(1, Math.round((w / origDims.width) * origDims.height)));
                        }
                      }}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="col-span-1 flex justify-center pb-2">
                    <button
                      type="button"
                      onClick={() => setLockRatio((v) => !v)}
                      className={`rounded-lg p-1.5 border cursor-pointer ${
                        lockRatio
                          ? "border-[#7C3AED] bg-[#F5F3FF] text-[#7C3AED]"
                          : "border-[#CBD5E1] bg-white text-[#64748B]"
                      }`}
                      title="Toggle aspect ratio lock"
                    >
                      {lockRatio ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                  <div className="col-span-5">
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={8000}
                      value={height}
                      onChange={(e) => {
                        const h = Math.max(1, Number(e.target.value));
                        setHeight(h);
                        if (lockRatio && origDims.height > 0) {
                          setWidth(Math.max(1, Math.round((h / origDims.height) * origDims.width)));
                        }
                      }}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Output Format
                    </label>
                    <select
                      value={format}
                      onChange={(e) =>
                        setFormat(e.target.value as "image/webp" | "image/jpeg" | "image/png")
                      }
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                    >
                      <option value="image/webp">WebP (Smallest)</option>
                      <option value="image/jpeg">JPEG</option>
                      <option value="image/png">PNG (Lossless)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Resize Fit
                    </label>
                    <select
                      value={fitMode}
                      onChange={(e) => setFitMode(e.target.value as "cover" | "contain")}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                    >
                      <option value="cover">Fill / Crop</option>
                      <option value="contain">Fit Inside</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#475569] mb-1">
                    <span>Quality</span>
                    <span>{format === "image/png" ? "Lossless" : `${quality}%`}</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    disabled={format === "image/png"}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-full accent-[#7C3AED] disabled:opacity-40"
                  />
                </div>
              </div>

              {/* Batch Results */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-center">
                    <p className="text-[11px] text-[#64748B]">Original Total</p>
                    <p className="text-sm sm:text-base font-bold text-[#0F172A]">
                      {formatBytes(totalBatchOrig)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-3 text-center">
                    <p className="text-[11px] text-[#065F46]">Optimized Total</p>
                    <p className="text-sm sm:text-base font-bold text-[#047857]">
                      {formatBytes(totalBatchOpt)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] p-3 text-center">
                    <p className="text-[11px] text-[#5B21B6]">Total Saved</p>
                    <p className="text-sm sm:text-base font-bold text-[#7C3AED]">
                      {batchSavedPct >= 0 ? `-${batchSavedPct}%` : `+${Math.abs(batchSavedPct)}%`}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                    {batchProcessing && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#7C3AED]" />}
                    {batchFiles.length} image{batchFiles.length === 1 ? "" : "s"} in queue
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setBatchFiles([]);
                        setBatchResults([]);
                      }}
                      className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                    >
                      Clear all
                    </button>
                    {batchResults.length > 1 && (
                      <button
                        type="button"
                        onClick={handleDownloadBatchZip}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#10B981] px-4 py-2 text-xs font-semibold text-white hover:bg-[#059669] cursor-pointer"
                      >
                        <Archive className="h-3.5 w-3.5" />
                        Download All ZIP
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5 max-h-[420px] overflow-y-auto thin-scroll pr-1">
                  {batchResults.map((r) => {
                    const pct = formatSavedPercent(r.origSize, r.blob.size);
                    return (
                      <div
                        key={r.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img loading="lazy" decoding="async"
                            src={r.url}
                            alt={r.name}
                            className="h-12 w-12 shrink-0 rounded-lg border border-[#E2E8F0] object-cover checkerboard-bg"
                          />
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate">
                              {r.outName}
                            </p>
                            <p className="text-[11px] text-[#64748B]">
                              {r.w}×{r.h} px • {formatBytes(r.origSize)} →{" "}
                              <strong className="text-[#047857]">{formatBytes(r.blob.size)}</strong>{" "}
                              ({pct >= 0 ? `-${pct}%` : `+${Math.abs(pct)}%`})
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => downloadBlob(r.blob, r.outName)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setBatchFiles((p) => p.filter((x) => x.id !== r.id));
                              setBatchResults((p) => p.filter((x) => x.id !== r.id));
                            }}
                            className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#64748B] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                            aria-label="Remove image"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ---------------- EXAM MODE (+ NAME & DOP STAMP) ---------------- */}
      {tab === "exam" && (
        <div>
          {!file ? (
            <Dropzone
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              title="Drop your passport photo or signature here"
              subtitle="Auto-compress under 20KB, 50KB, or 100KB — optional Name & Date of Photo (DOP) stamp for SSC/government exams."
              buttonLabel="Upload Photo / Signature"
              onFiles={handleExamFile}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F172A] truncate">{file.name}</p>
                    <p className="text-xs text-[#64748B]">
                      {origDims.width}×{origDims.height} px • {formatBytes(file.size)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setOrigUrl(null);
                      setOutBlob(null);
                      setOutUrl(null);
                      imgRef.current = null;
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Change
                  </button>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {EXAM_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => applyExamPreset(p)}
                        className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                          selectedExamPreset === p.id
                            ? "border-[#7C3AED] bg-[#F5F3FF] text-[#6D28D9] ring-1 ring-[#7C3AED]"
                            : "border-[#E2E8F0] bg-white text-[#334155]"
                        }`}
                      >
                        <p className="text-xs font-semibold leading-tight">{p.label}</p>
                        <p className="text-[10px] text-[#64748B] mt-0.5">
                          {p.w}×{p.h} px · ≤ {p.maxKb} KB
                        </p>
                      </button>
                    ))}
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#475569] mb-1.5">
                      Max File Size Limit (KB)
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {[20, 50, 100, 200].map((kb) => (
                        <button
                          key={kb}
                          type="button"
                          onClick={() => setExamTargetKb(kb)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                            examTargetKb === kb
                              ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                              : "border-[#CBD5E1] bg-white text-[#334155]"
                          }`}
                        >
                          {kb} KB
                        </button>
                      ))}
                      <input
                        type="number"
                        min={5}
                        max={2000}
                        value={examTargetKb}
                        onChange={(e) => setExamTargetKb(Math.max(5, Number(e.target.value)))}
                        className="w-24 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Width
                      </label>
                      <input
                        type="number"
                        min={32}
                        max={4000}
                        value={examW}
                        onChange={(e) => {
                          setSelectedExamPreset("custom");
                          setExamW(Number(e.target.value));
                        }}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Height
                      </label>
                      <input
                        type="number"
                        min={32}
                        max={4000}
                        value={examH}
                        onChange={(e) => {
                          setSelectedExamPreset("custom");
                          setExamH(Number(e.target.value));
                        }}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                        Fit
                      </label>
                      <select
                        value={examFit}
                        onChange={(e) => setExamFit(e.target.value as "cover" | "contain")}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-2 py-2 text-sm"
                      >
                        <option value="cover">Crop</option>
                        <option value="contain">White</option>
                      </select>
                    </div>
                  </div>

                  {/* Name & Date of Photo (DOP) Stamp */}
                  <div className="border-t border-[#E2E8F0] pt-3 space-y-2.5">
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0F172A] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={enableDop}
                        onChange={(e) => setEnableDop(e.target.checked)}
                        className="h-4 w-4 rounded accent-[#7C3AED]"
                      />
                      Add Name &amp; Date of Photo (DOP) strip (SSC / Exam)
                    </label>
                    {enableDop && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="FULL NAME"
                          value={dopName}
                          onChange={(e) => setDopName(e.target.value)}
                          className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs uppercase"
                        />
                        <input
                          type="text"
                          placeholder="DD-MM-YYYY"
                          value={dopDate}
                          onChange={(e) => setDopDate(e.target.value)}
                          className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {outBlob && (
                  <div
                    className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-medium ${
                      underExamLimit
                        ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
                        : "border-amber-200 bg-amber-50 text-amber-800"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {underExamLimit
                      ? `Ready! ${formatBytes(outBlob.size)} — under your ${examTargetKb} KB cap (quality ${
                          outMeta?.qualityUsed ?? 0
                        }%).`
                      : `Output is ${formatBytes(outBlob.size)}. Try smaller dimensions.`}
                  </div>
                )}

                <div className="rounded-2xl border border-[#E2E8F0] checkerboard-bg p-6 flex flex-col items-center justify-center min-h-[280px]">
                  {outUrl ? (
                    <img loading="lazy" decoding="async"
                      src={outUrl}
                      alt="Exam photo output"
                      className="max-h-[380px] max-w-full object-contain rounded-lg shadow-md bg-white"
                    />
                  ) : (
                    origUrl && (
                      <img loading="lazy" decoding="async"
                        src={origUrl}
                        alt="Original preview"
                        className="max-h-[380px] max-w-full object-contain rounded-lg"
                      />
                    )
                  )}
                  {outMeta && (
                    <p className="mt-3 rounded-full bg-white/95 border border-[#E2E8F0] px-3 py-1 text-[11px] font-medium text-[#475569]">
                      {outMeta.w} × {outMeta.h} px • JPEG Quality {outMeta.qualityUsed}%
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!outBlob || !file) return;
                    downloadBlob(
                      outBlob,
                      `${sanitizeFilename(file.name, "exam")}-${examTargetKb}kb.jpg`
                    );
                  }}
                  disabled={!outBlob}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:from-[#6D28D9] hover:to-[#1D4ED8] disabled:opacity-50 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Download Exam JPEG ({outBlob ? formatBytes(outBlob.size) : ""})
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
