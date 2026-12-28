"use client";

import { useState, useCallback } from "react";
import { Download, Loader2, CheckCircle2, FileWarning, ImageIcon } from "lucide-react";
import JSZip from "jszip";
import { Dropzone } from "@/components/layout/Dropzone";
import { formatBytes, sanitizeFilename, downloadBlob } from "@/lib/format";

type OutFormat = "image/jpeg" | "image/png" | "image/webp";
const EXT: Record<OutFormat, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

interface Result { name: string; blob: Blob; from: string }

async function convert(file: File, format: OutFormat, quality: number): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    if (format === "image/jpeg") { ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    ctx.drawImage(img, 0, 0);
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Conversion failed — this browser may not support that output format."))), format, quality));
  } finally { URL.revokeObjectURL(url); }
}

export function ImageConverterTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [format, setFormat] = useState<OutFormat>("image/jpeg");
  const [quality, setQuality] = useState(0.92);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Result[]>([]);

  const handleFiles = useCallback((incoming: File[]) => {
    setFiles(incoming.filter((f) => f.type.startsWith("image/")));
    setResults([]); setError(null);
  }, []);

  const run = useCallback(async () => {
    if (!files.length) return;
    setBusy(true); setError(null); setResults([]);
    try {
      const out: Result[] = [];
      for (const f of files) {
        const blob = await convert(f, format, quality);
        out.push({ name: `${sanitizeFilename(f.name, "image")}.${EXT[format]}`, blob, from: f.name });
      }
      setResults(out);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not convert these images. Try JPG, PNG, or WebP inputs.");
    } finally { setBusy(false); }
  }, [files, format, quality]);

  const downloadZip = useCallback(async () => {
    const zip = new JSZip();
    results.forEach((r) => zip.file(r.name, r.blob));
    downloadBlob(await zip.generateAsync({ type: "blob" }), "converted-images.zip");
  }, [results]);

  const selectClass = "rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A]";
  const labelClass = "block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1.5";

  return (
    <div className="space-y-5">
      <Dropzone accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" multiple
        title="Drop JPG, PNG, or WebP images here to convert them"
        subtitle="Convert between JPG, PNG, and WebP in your browser — files are not uploaded. HEIC is not supported."
        buttonLabel={busy ? "Converting..." : "Select Images"} onFiles={handleFiles} compact={files.length > 0} />
      {files.length > 0 && (
        <>
          <p className="flex items-center gap-2 text-sm text-[#334155]"><ImageIcon className="h-4 w-4 text-[#7C3AED]" />
            {files.length} image{files.length === 1 ? "" : "s"} selected • {formatBytes(files.reduce((s, f) => s + f.size, 0))}</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label className={labelClass} htmlFor="img-format">Convert to</label>
              <select id="img-format" className={selectClass} value={format} onChange={(e) => setFormat(e.target.value as OutFormat)}>
                <option value="image/jpeg">JPG (photos, form uploads)</option>
                <option value="image/png">PNG (transparency, graphics)</option>
                <option value="image/webp">WebP (smallest for websites)</option>
              </select></div>
            {format !== "image/png" && (
              <div><label className={labelClass} htmlFor="img-quality">Quality</label>
                <select id="img-quality" className={selectClass} value={quality} onChange={(e) => setQuality(Number(e.target.value))}>
                  <option value={0.92}>High (92%)</option><option value={0.8}>Balanced (80%)</option><option value={0.65}>Smaller file (65%)</option>
                </select></div>
            )}
          </div>
          <button type="button" onClick={run} disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Convert Images
          </button>
        </>
      )}
      {error && <div className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"><FileWarning className="h-4 w-4 shrink-0" />{error}</div>}
      {results.length > 0 && (
        <div className="space-y-3 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-[#047857]"><CheckCircle2 className="h-5 w-5 text-[#10B981]" /> Converted {results.length} image{results.length === 1 ? "" : "s"}</p>
          <ul className="space-y-2">
            {results.map((r) => (
              <li key={r.name} className="flex flex-wrap items-center gap-3 text-sm">
                <span className="min-w-0 truncate font-medium">{r.name}</span>
                <span className="text-xs text-[#64748B]">{formatBytes(r.blob.size)}</span>
                <button type="button" onClick={() => downloadBlob(r.blob, r.name)} className="inline-flex items-center gap-1 font-semibold text-[#2563EB] underline cursor-pointer"><Download className="h-3.5 w-3.5" /> Download</button>
              </li>
            ))}
          </ul>
          {results.length > 1 && (
            <button type="button" onClick={downloadZip} className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer">
              <Download className="h-4 w-4" /> Download All as ZIP
            </button>
          )}
        </div>
      )}
    </div>
  );
}
