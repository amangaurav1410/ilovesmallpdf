"use client";

import { useState, useCallback } from "react";
import { Download, Loader2, FileText, FileWarning, CheckCircle2 } from "lucide-react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { Dropzone } from "@/components/layout/Dropzone";
import { formatBytes, sanitizeFilename, downloadBlob } from "@/lib/format";

export type PdfPageToolMode = "rotate" | "page-numbers" | "watermark" | "delete-pages" | "crop";

const MODE_COPY: Record<PdfPageToolMode, { title: string; subtitle: string; action: string; suffix: string }> = {
  rotate: {
    title: "Drop a PDF here to rotate its pages",
    subtitle: "Fix sideways scans and photos. Rotation runs in your browser — the file is not uploaded.",
    action: "Rotate PDF",
    suffix: "rotated",
  },
  "page-numbers": {
    title: "Drop a PDF here to add page numbers",
    subtitle: "Number reports, assignments, and application bundles. Runs in your browser — the file is not uploaded.",
    action: "Add Page Numbers",
    suffix: "numbered",
  },
  "delete-pages": {
    title: "Drop a PDF here to delete pages from it",
    subtitle: "Remove blank, duplicate, or unwanted pages. Runs in your browser — the file is not uploaded.",
    action: "Delete Pages & Download",
    suffix: "pages-removed",
  },
  crop: {
    title: "Drop a PDF here to crop its margins",
    subtitle: "Trim white borders from scans and printouts. Runs in your browser — the file is not uploaded.",
    action: "Crop PDF",
    suffix: "cropped",
  },
  watermark: {
    title: "Drop a PDF here to add a text watermark",
    subtitle: "Stamp DRAFT, CONFIDENTIAL, or your business name across pages. Runs in your browser — the file is not uploaded.",
    action: "Add Watermark",
    suffix: "watermarked",
  },
};

/** Parse "1-3, 5" into a set of 0-based page indexes; empty = all pages. */
function parseRange(input: string, total: number): Set<number> | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const pages = new Set<number>();
  for (const part of trimmed.split(",")) {
    const m = part.trim().match(/^(\d+)\s*(?:-\s*(\d+))?$/);
    if (!m) return new Set();
    const start = parseInt(m[1], 10);
    const end = m[2] ? parseInt(m[2], 10) : start;
    for (let p = Math.min(start, end); p <= Math.max(start, end); p++) {
      if (p >= 1 && p <= total) pages.add(p - 1);
    }
  }
  return pages;
}

const selectClass =
  "rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A]";
const inputClass =
  "rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] w-full";
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1.5";

export function PdfPageToolsTool({ mode }: { mode: PdfPageToolMode }) {
  const copy = MODE_COPY[mode];
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ blob: Blob; name: string } | null>(null);

  const [angle, setAngle] = useState(90);
  const [range, setRange] = useState("");
  const [position, setPosition] = useState("bottom-center");
  const [format, setFormat] = useState("n");
  const [startAt, setStartAt] = useState(1);
  const [skipFirst, setSkipFirst] = useState(false);
  const [wmText, setWmText] = useState("DRAFT");
  const [wmOpacity, setWmOpacity] = useState(0.18);
  const [wmSize, setWmSize] = useState(54);
  const [cropPct, setCropPct] = useState(10);
  const [cropRange, setCropRange] = useState("");

  const handleFiles = useCallback(async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setFile(f);
    setResult(null);
    setError(null);
    setPageCount(null);
    try {
      const doc = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: false });
      setPageCount(doc.getPageCount());
    } catch {
      setError("Could not open this PDF. It may be password-protected or corrupted — unlock it first and try again.");
    }
  }, []);

  const run = useCallback(async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const doc = await PDFDocument.load(await file.arrayBuffer());
      const pages = doc.getPages();
      const total = pages.length;

      if (mode === "rotate") {
        const target = parseRange(range, total);
        if (target && target.size === 0) throw new Error("That page range does not match any page in this PDF.");
        pages.forEach((page, i) => {
          if (target && !target.has(i)) return;
          const current = page.getRotation().angle;
          page.setRotation(degrees(((current + angle) % 360 + 360) % 360));
        });
      } else if (mode === "page-numbers") {
        const font = await doc.embedFont(StandardFonts.Helvetica);
        pages.forEach((page, i) => {
          if (skipFirst && i === 0) return;
          const n = startAt + i - (skipFirst ? 1 : 0);
          const label =
            format === "n-of-total" ? `${n} / ${total - (skipFirst ? 1 : 0) + startAt - 1}` :
            format === "page-n" ? `Page ${n}` : `${n}`;
          const size = 10;
          const width = font.widthOfTextAtSize(label, size);
          const { width: pw, height: ph } = page.getSize();
          const x = position.endsWith("left") ? 36 : position.endsWith("right") ? pw - 36 - width : (pw - width) / 2;
          const y = position.startsWith("top") ? ph - 28 : 24;
          page.drawText(label, { x, y, size, font, color: rgb(0.35, 0.35, 0.35) });
        });
      } else if (mode === "delete-pages") {
        const target = parseRange(range, total);
        if (!target || target.size === 0) throw new Error("Enter the pages to delete, for example 2, 5-7.");
        if (target.size >= total) throw new Error("That would delete every page. Keep at least one page in the PDF.");
        [...target].sort((a, b) => b - a).forEach((i) => doc.removePage(i));
      } else if (mode === "crop") {
        const target = parseRange(cropRange, total);
        if (target && target.size === 0) throw new Error("That page range does not match any page in this PDF.");
        const pct = Math.min(40, Math.max(0, cropPct)) / 100;
        if (pct === 0) throw new Error("Choose a crop percentage above 0.");
        pages.forEach((page, i) => {
          if (target && !target.has(i)) return;
          const box = page.getCropBox();
          const dx = box.width * pct / 2;
          const dy = box.height * pct / 2;
          page.setCropBox(box.x + dx, box.y + dy, box.width - dx * 2, box.height - dy * 2);
        });
      } else {
        const text = wmText.trim() || "DRAFT";
        const font = await doc.embedFont(StandardFonts.HelveticaBold);
        pages.forEach((page) => {
          const { width: pw, height: ph } = page.getSize();
          const tw = font.widthOfTextAtSize(text, wmSize);
          page.drawText(text, {
            x: (pw - tw / Math.SQRT2) / 2,
            y: (ph - tw / Math.SQRT2) / 2,
            size: wmSize,
            font,
            color: rgb(0.55, 0.55, 0.55),
            opacity: wmOpacity,
            rotate: degrees(45),
          });
        });
      }

      const bytes = await doc.save();
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
      setResult({ blob, name: `${sanitizeFilename(file.name, "document")}-${copy.suffix}.pdf` });
    } catch (err) {
      setError(err instanceof Error && /page range|delete|Crop|crop/.test(err.message)
        ? err.message
        : "Could not process this PDF. It may be password-protected or corrupted — unlock it first and try again.");
    } finally {
      setBusy(false);
    }
  }, [file, mode, angle, range, position, format, startAt, skipFirst, wmText, wmOpacity, wmSize, cropPct, cropRange, copy.suffix]);

  return (
    <div className="space-y-5">
      <Dropzone
        accept="application/pdf,.pdf"
        title={copy.title}
        subtitle={copy.subtitle}
        buttonLabel={busy ? "Working..." : "Select PDF"}
        onFiles={handleFiles}
        compact={Boolean(file)}
      />

      {file && (
        <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#E11D48]">
            <FileText className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0F172A] truncate">{file.name}</p>
            <p className="text-xs text-[#64748B]">
              {formatBytes(file.size)}{pageCount !== null ? ` • ${pageCount} page${pageCount === 1 ? "" : "s"}` : ""}
            </p>
          </div>
        </div>
      )}

      {file && pageCount !== null && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {mode === "rotate" && (
            <>
              <div>
                <label className={labelClass} htmlFor="rotate-angle">Rotate by</label>
                <select id="rotate-angle" className={selectClass} value={angle} onChange={(e) => setAngle(Number(e.target.value))}>
                  <option value={90}>90° clockwise</option>
                  <option value={180}>180° (upside down)</option>
                  <option value={270}>90° counter-clockwise</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="rotate-range">Pages (blank = all)</label>
                <input id="rotate-range" className={inputClass} placeholder="e.g. 1-3, 5" value={range} onChange={(e) => setRange(e.target.value)} />
              </div>
            </>
          )}
          {mode === "page-numbers" && (
            <>
              <div>
                <label className={labelClass} htmlFor="pn-position">Position</label>
                <select id="pn-position" className={selectClass} value={position} onChange={(e) => setPosition(e.target.value)}>
                  <option value="bottom-center">Bottom centre</option>
                  <option value="bottom-right">Bottom right</option>
                  <option value="bottom-left">Bottom left</option>
                  <option value="top-center">Top centre</option>
                  <option value="top-right">Top right</option>
                  <option value="top-left">Top left</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="pn-format">Format</label>
                <select id="pn-format" className={selectClass} value={format} onChange={(e) => setFormat(e.target.value)}>
                  <option value="n">1, 2, 3…</option>
                  <option value="page-n">Page 1, Page 2…</option>
                  <option value="n-of-total">1 / 10, 2 / 10…</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="pn-start">Start at</label>
                <input id="pn-start" type="number" min={0} className={inputClass} value={startAt} onChange={(e) => setStartAt(Number(e.target.value) || 0)} />
              </div>
              <label className="flex items-center gap-2 text-sm text-[#334155]">
                <input type="checkbox" checked={skipFirst} onChange={(e) => setSkipFirst(e.target.checked)} />
                Skip first page (cover page)
              </label>
            </>
          )}
          {mode === "delete-pages" && (
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="delete-range">Pages to delete</label>
              <input id="delete-range" className={inputClass} placeholder="e.g. 2, 5-7, 10" value={range} onChange={(e) => setRange(e.target.value)} />
              <p className="mt-1.5 text-xs text-[#64748B]">Page numbers as they appear in the file (1 = first page). Keep at least one page.</p>
            </div>
          )}
          {mode === "crop" && (
            <>
              <div>
                <label className={labelClass} htmlFor="crop-pct">Trim margins by</label>
                <select id="crop-pct" className={selectClass} value={cropPct} onChange={(e) => setCropPct(Number(e.target.value))}>
                  <option value={5}>5% (light trim)</option>
                  <option value={10}>10% (typical scan border)</option>
                  <option value={15}>15%</option>
                  <option value={20}>20%</option>
                  <option value={30}>30% (heavy crop)</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="crop-range">Pages (blank = all)</label>
                <input id="crop-range" className={inputClass} placeholder="e.g. 1-3, 5" value={cropRange} onChange={(e) => setCropRange(e.target.value)} />
              </div>
            </>
          )}
          {mode === "watermark" && (
            <>
              <div>
                <label className={labelClass} htmlFor="wm-text">Watermark text</label>
                <input id="wm-text" className={inputClass} maxLength={40} value={wmText} onChange={(e) => setWmText(e.target.value)} />
              </div>
              <div>
                <label className={labelClass} htmlFor="wm-opacity">Opacity</label>
                <select id="wm-opacity" className={selectClass} value={wmOpacity} onChange={(e) => setWmOpacity(Number(e.target.value))}>
                  <option value={0.1}>Very light (10%)</option>
                  <option value={0.18}>Light (18%)</option>
                  <option value={0.3}>Medium (30%)</option>
                  <option value={0.45}>Strong (45%)</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="wm-size">Text size</label>
                <select id="wm-size" className={selectClass} value={wmSize} onChange={(e) => setWmSize(Number(e.target.value))}>
                  <option value={36}>Small</option>
                  <option value={54}>Medium</option>
                  <option value={72}>Large</option>
                </select>
              </div>
            </>
          )}
        </div>
      )}

      {file && pageCount !== null && (
        <button
          type="button"
          onClick={run}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {copy.action}
        </button>
      )}

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <FileWarning className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-5 space-y-4">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
            <p className="text-sm font-semibold text-[#047857]">
              Done — {result.name} • {formatBytes(result.blob.size)}. Open it once to check before sharing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, result.name)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </button>
        </div>
      )}
    </div>
  );
}
