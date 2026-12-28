"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
  Wand2,
  Download,
  Loader2,
  AlertCircle,
  RefreshCw,
  SlidersHorizontal,
  Copy,
  Check,
} from "lucide-react";
import { Dropzone } from "@/components/layout/Dropzone";
import { downloadBlob, sanitizeFilename, formatBytes } from "@/lib/format";

type BgFill =
  | { type: "transparent" }
  | { type: "solid"; color: string }
  | { type: "gradient"; from: string; to: string };

const STUDIO_PRESETS: Array<{ id: string; label: string; fill: BgFill; swatchCss: string }> = [
  { id: "transparent", label: "Transparent", fill: { type: "transparent" }, swatchCss: "" },
  { id: "white", label: "White", fill: { type: "solid", color: "#FFFFFF" }, swatchCss: "#FFFFFF" },
  { id: "black", label: "Black", fill: { type: "solid", color: "#0F172A" }, swatchCss: "#0F172A" },
  { id: "cobalt", label: "Cobalt", fill: { type: "solid", color: "#2563EB" }, swatchCss: "#2563EB" },
  { id: "sky", label: "Passport Blue", fill: { type: "solid", color: "#DBEAFE" }, swatchCss: "#DBEAFE" },
  { id: "mint", label: "Soft Mint", fill: { type: "solid", color: "#D1FAE5" }, swatchCss: "#D1FAE5" },
  {
    id: "grad-indigo",
    label: "Indigo Glow",
    fill: { type: "gradient", from: "#2563EB", to: "#7C3AED" },
    swatchCss: "linear-gradient(135deg, #2563EB, #7C3AED)",
  },
  {
    id: "grad-sunset",
    label: "Sunset",
    fill: { type: "gradient", from: "#F43F5E", to: "#F59E0B" },
    swatchCss: "linear-gradient(135deg, #F43F5E, #F59E0B)",
  },
  {
    id: "grad-aqua",
    label: "Ocean Breeze",
    fill: { type: "gradient", from: "#06B6D4", to: "#10B981" },
    swatchCss: "linear-gradient(135deg, #06B6D4, #10B981)",
  },
  {
    id: "grad-studio",
    label: "Studio Slate",
    fill: { type: "gradient", from: "#F1F5F9", to: "#CBD5E1" },
    swatchCss: "linear-gradient(135deg, #F1F5F9, #CBD5E1)",
  },
];

type ExportAspect = "original" | "square" | "passport";

export function BackgroundRemoverTool() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  const [modelType, setModelType] = useState<"isnet_fp16" | "isnet_quint8">("isnet_fp16");
  const [processing, setProcessing] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [progressPct, setProgressPct] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [sliderPos, setSliderPos] = useState(50);
  const [selectedPresetId, setSelectedPresetId] = useState("transparent");
  const [bgFill, setBgFill] = useState<BgFill>({ type: "transparent" });
  const [customColor, setCustomColor] = useState("#2563EB");
  const [aspect, setAspect] = useState<ExportAspect>("original");
  const [copied, setCopied] = useState(false);

  const urlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const handleSelectFile = useCallback((files: File[]) => {
    const file = files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select a JPG, PNG, or WebP image.");
      return;
    }
    setError(null);
    const url = URL.createObjectURL(file);
    urlsRef.current.push(url);
    setOriginalFile(file);
    setOriginalUrl(url);
    setResultBlob(null);
    setResultUrl(null);
    setProgressPct(0);
    setProgressText("");
    setSliderPos(50);
  }, []);

  const handleRemoveBackground = async () => {
    if (!originalFile) return;
    setProcessing(true);
    setError(null);
    setProgressPct(5);
    setProgressText("Initializing browser AI engine…");

    try {
      const { removeBackground } = await import("@imgly/background-removal");

      const blob = await removeBackground(originalFile, {
        model: modelType,
        output: { format: "image/png", quality: 1 },
        progress: (key: string, current: number, total: number) => {
          const pct = total > 0 ? Math.min(99, Math.round((current / total) * 100)) : 50;
          setProgressPct(pct);
          if (key.includes("fetch")) {
            setProgressText(`Downloading AI model locally (${pct}%) — cached after first use`);
          } else if (key.includes("compute")) {
            setProgressText(`Removing background with WASM AI (${pct}%)…`);
          } else {
            setProgressText(`Processing image (${pct}%)…`);
          }
        },
      });

      const outUrl = URL.createObjectURL(blob);
      urlsRef.current.push(outUrl);
      setResultBlob(blob);
      setResultUrl(outUrl);
      setProgressPct(100);
      setProgressText("Done! Compare before and after below.");
    } catch (err) {
      console.error(err);
      setError(
        "Background removal failed in this browser session. Make sure WebAssembly is enabled and you have internet access for the initial AI model download."
      );
    } finally {
      setProcessing(false);
    }
  };

  const renderCompositeBlob = async (): Promise<Blob> => {
    if (!resultBlob) throw new Error("No result image.");
    if (bgFill.type === "transparent" && aspect === "original") {
      return resultBlob;
    }

    const imgUrl = URL.createObjectURL(resultBlob);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Image load failed"));
        el.src = imgUrl;
      });

      let targetW = img.naturalWidth;
      let targetH = img.naturalHeight;
      if (aspect === "square") {
        const side = Math.max(img.naturalWidth, img.naturalHeight);
        targetW = side;
        targetH = side;
      } else if (aspect === "passport") {
        targetW = 826;
        targetH = 1062; // exact 3.5 × 4.5 cm @ 600 DPI
      }

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      if (bgFill.type === "solid") {
        ctx.fillStyle = bgFill.color;
        ctx.fillRect(0, 0, targetW, targetH);
      } else if (bgFill.type === "gradient") {
        const grad = ctx.createLinearGradient(0, 0, targetW, targetH);
        grad.addColorStop(0, bgFill.from);
        grad.addColorStop(1, bgFill.to);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, targetW, targetH);
      }

      const scale = Math.min(targetW / img.naturalWidth, targetH / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (targetW - dw) / 2;
      const dy = targetH - dh; // ground portraits cleanly at bottom edge
      ctx.drawImage(img, dx, dy, dw, dh);

      return await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("PNG export failed"))),
          "image/png"
        );
      });
    } finally {
      URL.revokeObjectURL(imgUrl);
    }
  };

  const handleDownload = async () => {
    if (!resultBlob || !originalFile) return;
    const base = sanitizeFilename(originalFile.name, "cutout");
    const outBlob = await renderCompositeBlob();
    downloadBlob(
      outBlob,
      `${base}-${bgFill.type === "transparent" ? "no-bg" : "studio"}${
        aspect !== "original" ? `-${aspect}` : ""
      }.png`
    );
  };

  const handleCopyClipboard = async () => {
    try {
      const outBlob = await renderCompositeBlob();
      await navigator.clipboard.write([new ClipboardItem({ "image/png": outBlob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Clipboard image copy is not supported in this browser. Use Download PNG instead.");
    }
  };

  const previewBgCss =
    bgFill.type === "solid"
      ? bgFill.color
      : bgFill.type === "gradient"
      ? `linear-gradient(135deg, ${bgFill.from}, ${bgFill.to})`
      : undefined;

  return (
    <div className="space-y-6">
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {!originalFile ? (
        <Dropzone
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          title="Drop a photo to remove its background with local AI"
          subtitle="Swap transparent, solid colors, or designer studio gradients — export Original, Square (1:1), or Passport (3.5×4.5) PNGs."
          buttonLabel="Upload Image"
          onFiles={handleSelectFile}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#0F172A] truncate">{originalFile.name}</p>
              <p className="text-xs text-[#64748B]">
                Original: {formatBytes(originalFile.size)}
                {resultBlob ? ` • Cutout PNG: ${formatBytes(resultBlob.size)}` : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOriginalFile(null);
                setOriginalUrl(null);
                setResultBlob(null);
                setResultUrl(null);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              New Image
            </button>
          </div>

          {!resultUrl && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex items-center justify-center min-h-[280px]">
                {originalUrl && (
                  <img loading="lazy" decoding="async"
                    src={originalUrl}
                    alt="Uploaded preview"
                    className="max-h-[420px] max-w-full object-contain rounded-xl shadow-sm"
                  />
                )}
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
                <h2 className="text-sm font-bold text-[#0F172A]">AI Model Mode</h2>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => setModelType("isnet_quint8")}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      modelType === "isnet_quint8"
                        ? "border-[#7C3AED] bg-[#F5F3FF] ring-1 ring-[#7C3AED]"
                        : "border-[#E2E8F0] bg-white"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#0F172A]">Fast (Compact)</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">
                      Smaller download, quicker run
                    </p>
                  </button>
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => setModelType("isnet_fp16")}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      modelType === "isnet_fp16"
                        ? "border-[#7C3AED] bg-[#F5F3FF] ring-1 ring-[#7C3AED]"
                        : "border-[#E2E8F0] bg-white"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#0F172A]">Balanced HD</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">
                      Sharper edges for hair &amp; products
                    </p>
                  </button>
                </div>

                {processing && (
                  <div className="space-y-2 rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] p-3.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#6D28D9]">
                      <span className="flex items-center gap-1.5">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Running AI locally…
                      </span>
                      <span>{progressPct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-[#5B21B6]">{progressText}</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleRemoveBackground}
                  disabled={processing}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#7C3AED]/20 hover:from-[#6D28D9] hover:to-[#1D4ED8] disabled:opacity-60 transition-all cursor-pointer"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Removing Background…
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" />
                      Remove Background
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {resultUrl && originalUrl && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-3">
                <div
                  className={`relative w-full overflow-hidden rounded-2xl border border-[#CBD5E1] select-none ${
                    bgFill.type === "transparent" ? "checkerboard-bg" : ""
                  }`}
                  style={{ background: previewBgCss, minHeight: 300 }}
                >
                  <img loading="lazy" decoding="async"
                    src={resultUrl}
                    alt="Background removed result"
                    className="block w-full max-h-[520px] object-contain mx-auto pointer-events-none"
                  />
                  <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <div className="h-full w-full bg-[#F8FAFC] flex items-center justify-center">
                      <img loading="lazy" decoding="async"
                        src={originalUrl}
                        alt="Original before removal"
                        className="block w-full max-h-[520px] object-contain mx-auto"
                      />
                    </div>
                  </div>
                  <div
                    className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(15,23,42,0.45)]"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#7C3AED] shadow-lg border border-[#E2E8F0]">
                      <SlidersHorizontal className="h-4 w-4" />
                    </div>
                  </div>
                  <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#0F172A]/75 px-2.5 py-1 text-[11px] font-semibold text-white">
                    Before
                  </span>
                  <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#7C3AED]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                    After
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label="Before and after comparison slider"
                    className="absolute inset-0 h-full w-full opacity-0 cursor-ew-resize"
                  />
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
                <h2 className="text-sm font-bold text-[#0F172A]">
                  Backgrounds &amp; Gradients
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {STUDIO_PRESETS.map((preset) => {
                    const active = selectedPresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSelectedPresetId(preset.id);
                          setBgFill(preset.fill);
                        }}
                        className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? "border-[#7C3AED] bg-white ring-1 ring-[#7C3AED] text-[#0F172A]"
                            : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1]"
                        }`}
                      >
                        <span
                          className={`h-4 w-4 shrink-0 rounded-full border border-[#CBD5E1] ${
                            preset.fill.type === "transparent" ? "checkerboard-bg" : ""
                          }`}
                          style={{ background: preset.swatchCss || undefined }}
                        />
                        <span className="truncate">{preset.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <label className="text-xs font-semibold text-[#475569]">Custom Solid</label>
                  <input
                    type="color"
                    value={customColor}
                    onChange={(e) => {
                      setCustomColor(e.target.value);
                      setSelectedPresetId("custom");
                      setBgFill({ type: "solid", color: e.target.value });
                    }}
                    className="h-9 w-12 rounded-lg border border-[#CBD5E1] cursor-pointer bg-white"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#475569] mb-1.5">Export Ratio</p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: "original", label: "Original" },
                        { id: "square", label: "1:1 Sq" },
                        { id: "passport", label: "Passport" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAspect(opt.id)}
                        className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold cursor-pointer ${
                          aspect === opt.id
                            ? "border-[#7C3AED] bg-[#F5F3FF] text-[#6D28D9]"
                            : "border-[#E2E8F0] bg-white text-[#475569]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#059669] transition-colors cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Download PNG
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyClipboard}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#10B981]" />
                        Copied to Clipboard!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy PNG to Clipboard
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
