"use client";

import { useState, useCallback } from "react";
import {
  Layers,
  Scissors,
  FileArchive,
  ArrowUp,
  ArrowDown,
  Trash2,
  Download,
  Loader2,
  AlertCircle,
  CheckCircle2,
  FileText,
  GripVertical,
  Archive,
} from "lucide-react";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { Dropzone } from "@/components/layout/Dropzone";
import { loadPdfJs, buildPdfDocumentParams, copyUint8Array } from "@/lib/pdf-utils";
import {
  formatBytes,
  formatSavedPercent,
  sanitizeFilename,
  downloadBlob,
  parsePageRange,
  uid,
} from "@/lib/format";

export type PdfSuiteTab = "merge" | "split" | "compress";

interface MergeItem {
  id: string;
  file: File;
  name: string;
  size: number;
  pageCount: number;
  bytes: Uint8Array;
  thumbnailUrl?: string;
}

interface SplitResultItem {
  pageNumber: number;
  blob: Blob;
  size: number;
  name: string;
}

type CompressionLevel = "light" | "recommended" | "extreme" | "custom" | "target";

const COMPRESSION_PRESETS: Record<
  Exclude<CompressionLevel, "custom" | "target">,
  { label: string; desc: string; scale: number; quality: number }
> = {
  light: {
    label: "Light",
    desc: "Highest clarity (1.6× scale, 82% JPEG)",
    scale: 1.6,
    quality: 0.82,
  },
  recommended: {
    label: "Recommended",
    desc: "Balanced clarity & size (1.25×, 62%)",
    scale: 1.25,
    quality: 0.62,
  },
  extreme: {
    label: "Extreme",
    desc: "Smallest size (0.95×, 40% JPEG)",
    scale: 0.95,
    quality: 0.4,
  },
};

export function MergeSplitCompressTool({
  defaultTab = "merge",
}: {
  defaultTab?: PdfSuiteTab;
}) {
  const [activeTab, setActiveTab] = useState<PdfSuiteTab>(defaultTab);
  const [error, setError] = useState<string | null>(null);

  // Merge state
  const [mergeItems, setMergeItems] = useState<MergeItem[]>([]);
  const [mergeLoading, setMergeLoading] = useState(false);
  const [merging, setMerging] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [mergeDoneMsg, setMergeDoneMsg] = useState<string | null>(null);

  // Split state
  const [splitFile, setSplitFile] = useState<{
    name: string;
    size: number;
    pageCount: number;
    bytes: Uint8Array;
  } | null>(null);
  const [splitMode, setSplitMode] = useState<"range" | "each">("range");
  const [rangeInput, setRangeInput] = useState("1");
  const [splitting, setSplitting] = useState(false);
  const [splitResults, setSplitResults] = useState<SplitResultItem[]>([]);
  const [rangeBlobResult, setRangeBlobResult] = useState<{
    blob: Blob;
    name: string;
    pages: number;
  } | null>(null);

  // Compress state
  const [compressFile, setCompressFile] = useState<{
    name: string;
    size: number;
    pageCount: number;
    bytes: Uint8Array;
  } | null>(null);
  const [compressionLevel, setCompressionLevel] = useState<CompressionLevel>("recommended");
  const [targetKb, setTargetKb] = useState(200);
  const [customScale, setCustomScale] = useState(1.2);
  const [customQuality, setCustomQuality] = useState(60);
  const [grayscaleMode, setGrayscaleMode] = useState(false);
  const [compressing, setCompressing] = useState(false);
  const [compressProgress, setCompressProgress] = useState({ current: 0, total: 0 });
  const [compressedResult, setCompressedResult] = useState<{
    blob: Blob;
    size: number;
    name: string;
    targetKb?: number;
    metTarget?: boolean;
  } | null>(null);

  // ---------------- MERGE ----------------
  const handleAddMergeFiles = useCallback(async (files: File[]) => {
    setError(null);
    setMergeDoneMsg(null);
    const pdfFiles = files.filter(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
    );
    if (pdfFiles.length === 0) {
      setError("Please upload one or more valid PDF files.");
      return;
    }

    setMergeLoading(true);
    try {
      const pdfjs = await loadPdfJs();
      const added: MergeItem[] = [];
      for (const file of pdfFiles) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const doc = await PDFDocument.load(copyUint8Array(bytes), { ignoreEncryption: true });
        let thumbnailUrl: string | undefined;
        let previewTask: import("pdfjs-dist").PDFDocumentLoadingTask | null = null;
        try {
          previewTask = pdfjs.getDocument(buildPdfDocumentParams(bytes));
          const previewDoc = await previewTask.promise;
          const p1 = await previewDoc.getPage(1);
          const vp = p1.getViewport({ scale: 0.25 });
          const c = document.createElement("canvas");
          c.width = Math.max(1, Math.ceil(vp.width));
          c.height = Math.max(1, Math.ceil(vp.height));
          const cx = c.getContext("2d");
          if (cx) {
            cx.fillStyle = "#FFFFFF";
            cx.fillRect(0, 0, c.width, c.height);
          }
          await p1.render({ canvas: c, viewport: vp }).promise;
          thumbnailUrl = c.toDataURL("image/jpeg", 0.72);
        } catch {
          // Thumbnail optional
        } finally {
          if (previewTask) {
            await previewTask.destroy().catch(() => {});
          }
        }
        added.push({
          id: uid("pdf"),
          file,
          name: file.name,
          size: file.size,
          pageCount: doc.getPageCount(),
          bytes,
          thumbnailUrl,
        });
      }
      setMergeItems((prev) => [...prev, ...added]);
    } catch (err) {
      console.error(err);
      setError("One or more PDFs could not be read. Make sure they are not password-protected.");
    } finally {
      setMergeLoading(false);
    }
  }, []);

  const moveMergeItem = (from: number, to: number) => {
    if (to < 0 || to >= mergeItems.length || from === to) return;
    setMergeItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const handleMerge = async () => {
    if (mergeItems.length < 2) {
      setError("Add at least 2 PDF files to merge.");
      return;
    }
    setMerging(true);
    setError(null);
    setMergeDoneMsg(null);
    try {
      const merged = await PDFDocument.create();
      for (const item of mergeItems) {
        const src = await PDFDocument.load(copyUint8Array(item.bytes), {
          ignoreEncryption: true,
        });
        const copiedPages = await merged.copyPages(src, src.getPageIndices());
        copiedPages.forEach((p) => merged.addPage(p));
      }
      const outBytes = await merged.save();
      const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: "application/pdf" });
      downloadBlob(blob, "ilovesmallpdf-merged.pdf");
      setMergeDoneMsg(
        `Merged ${mergeItems.length} PDFs (${merged.getPageCount()} pages, ${formatBytes(
          blob.size
        )}).`
      );
    } catch (err) {
      console.error(err);
      setError("Failed to merge PDFs. Please try again.");
    } finally {
      setMerging(false);
    }
  };

  // ---------------- SPLIT ----------------
  const handleSelectSplitFile = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setError(null);
    setSplitResults([]);
    setRangeBlobResult(null);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const doc = await PDFDocument.load(copyUint8Array(bytes), { ignoreEncryption: true });
      const count = doc.getPageCount();
      setSplitFile({ name: file.name, size: file.size, pageCount: count, bytes });
      setRangeInput(count > 1 ? `1-${Math.min(3, count)}` : "1");
    } catch (err) {
      console.error(err);
      setError("Could not load this PDF file.");
    }
  }, []);

  const handleSplit = async () => {
    if (!splitFile) return;
    setSplitting(true);
    setError(null);
    setSplitResults([]);
    setRangeBlobResult(null);
    try {
      const src = await PDFDocument.load(copyUint8Array(splitFile.bytes), {
        ignoreEncryption: true,
      });
      const base = sanitizeFilename(splitFile.name, "document");

      if (splitMode === "range") {
        const pageNumbers = parsePageRange(rangeInput, splitFile.pageCount);
        if (pageNumbers.length === 0) {
          setError(`Enter a valid page range between 1 and ${splitFile.pageCount} (e.g., 1-3, 5).`);
          return;
        }
        const out = await PDFDocument.create();
        const copied = await out.copyPages(
          src,
          pageNumbers.map((n) => n - 1)
        );
        copied.forEach((p) => out.addPage(p));
        const outBytes = await out.save();
        const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: "application/pdf" });
        setRangeBlobResult({
          blob,
          name: `${base}-pages-${rangeInput.replace(/[^0-9,-]/g, "")}.pdf`,
          pages: pageNumbers.length,
        });
      } else {
        const items: SplitResultItem[] = [];
        for (let i = 0; i < splitFile.pageCount; i++) {
          const single = await PDFDocument.create();
          const [copied] = await single.copyPages(src, [i]);
          single.addPage(copied);
          const outBytes = await single.save();
          const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: "application/pdf" });
          items.push({
            pageNumber: i + 1,
            blob,
            size: blob.size,
            name: `${base}-page-${i + 1}.pdf`,
          });
        }
        setSplitResults(items);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to split PDF.");
    } finally {
      setSplitting(false);
    }
  };

  const handleDownloadSplitZip = async () => {
    if (!splitFile || splitResults.length === 0) return;
    const zip = new JSZip();
    for (const item of splitResults) {
      zip.file(item.name, item.blob);
    }
    const zipBlob = await zip.generateAsync({ type: "blob" });
    downloadBlob(zipBlob, `${sanitizeFilename(splitFile.name, "split")}-pages.zip`);
  };

  // ---------------- COMPRESS ----------------
  const handleSelectCompressFile = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setError(null);
    setCompressedResult(null);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const doc = await PDFDocument.load(copyUint8Array(bytes), { ignoreEncryption: true });
      setCompressFile({
        name: file.name,
        size: file.size,
        pageCount: doc.getPageCount(),
        bytes,
      });
    } catch (err) {
      console.error(err);
      setError("Could not read this PDF for compression.");
    }
  }, []);

  const handleCompress = async () => {
    if (!compressFile) return;
    setCompressing(true);
    setError(null);
    setCompressedResult(null);
    setCompressProgress({ current: 0, total: compressFile.pageCount });

    try {
      const pdfjs = await loadPdfJs();

      const renderAttempt = async (scale: number, quality: number): Promise<Blob> => {
        const srcTask = pdfjs.getDocument(buildPdfDocumentParams(compressFile.bytes));
        try {
          const srcDoc = await srcTask.promise;
          const outPdf = await PDFDocument.create();
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas context unavailable.");

          for (let i = 1; i <= srcDoc.numPages; i++) {
            setCompressProgress({ current: i, total: srcDoc.numPages });
            const page = await srcDoc.getPage(i);
            const baseViewport = page.getViewport({ scale: 1 });
            const viewport = page.getViewport({ scale });

            canvas.width = Math.ceil(viewport.width);
            canvas.height = Math.ceil(viewport.height);
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            await page.render({ canvas, viewport }).promise;

            if (grayscaleMode) {
              const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const d = imgData.data;
              for (let px = 0; px < d.length; px += 4) {
                const lum = Math.round(0.299 * d[px] + 0.587 * d[px + 1] + 0.114 * d[px + 2]);
                d[px] = lum;
                d[px + 1] = lum;
                d[px + 2] = lum;
              }
              ctx.putImageData(imgData, 0, 0);
            }

            const jpegBlob = await new Promise<Blob>((resolve, reject) => {
              canvas.toBlob(
                (b) => (b ? resolve(b) : reject(new Error("JPEG encoding failed."))),
                "image/jpeg",
                quality
              );
            });
            const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
            const embedded = await outPdf.embedJpg(jpegBytes);
            const newPage = outPdf.addPage([baseViewport.width, baseViewport.height]);
            newPage.drawImage(embedded, {
              x: 0,
              y: 0,
              width: baseViewport.width,
              height: baseViewport.height,
            });
          }

          const outBytes = await outPdf.save({ useObjectStreams: true });
          return new Blob([outBytes.buffer as ArrayBuffer], { type: "application/pdf" });
        } finally {
          await srcTask.destroy().catch(() => {});
        }
      };

      let blob: Blob;
      let metTarget: boolean | undefined;
      if (compressionLevel === "target") {
        const targetBytes = Math.max(10, targetKb) * 1024;
        // Progressively stronger settings; stop at the first that fits so
        // readability is preserved as much as the limit allows.
        const ladder: Array<[number, number]> = [
          [1.4, 0.75],
          [1.25, 0.62],
          [1.1, 0.52],
          [0.95, 0.42],
          [0.8, 0.34],
          [0.65, 0.28],
          [0.5, 0.22],
        ];
        blob = await renderAttempt(ladder[0][0], ladder[0][1]);
        for (let i = 1; i < ladder.length && blob.size > targetBytes; i++) {
          const next = await renderAttempt(ladder[i][0], ladder[i][1]);
          if (next.size < blob.size) blob = next;
        }
        metTarget = blob.size <= targetBytes;
      } else {
        const activeScale =
          compressionLevel === "custom" ? customScale : COMPRESSION_PRESETS[compressionLevel].scale;
        const activeQuality =
          compressionLevel === "custom"
            ? customQuality / 100
            : COMPRESSION_PRESETS[compressionLevel].quality;
        blob = await renderAttempt(activeScale, activeQuality);
      }

      setCompressedResult({
        blob,
        size: blob.size,
        name: `${sanitizeFilename(compressFile.name, "compressed")}-compressed.pdf`,
        ...(compressionLevel === "target" ? { targetKb: Math.max(10, targetKb), metTarget } : {}),
      });
    } catch (err) {
      console.error(err);
      setError("Compression failed. Try a different PDF or lower preset.");
    } finally {
      setCompressing(false);
    }
  };

  const totalMergePages = mergeItems.reduce((sum, i) => sum + i.pageCount, 0);
  const totalMergeSize = mergeItems.reduce((sum, i) => sum + i.size, 0);

  return (
    <div className="space-y-6">
      {/* Mode Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-1.5">
        {(
          [
            { id: "merge", label: "Merge PDF", icon: Layers },
            { id: "split", label: "Split PDF", icon: Scissors },
            { id: "compress", label: "Compress PDF", icon: FileArchive },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setError(null);
              }}
              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-white text-[#2563EB] shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ---------------- MERGE TAB ---------------- */}
      {activeTab === "merge" && (
        <div className="space-y-5">
          <Dropzone
            accept="application/pdf,.pdf"
            multiple
            compact={mergeItems.length > 0}
            title={
              mergeItems.length > 0
                ? "Add more PDFs to merge"
                : "Drop multiple PDF files here to combine"
            }
            subtitle="Reorder files using drag-and-drop or arrow buttons before merging."
            buttonLabel={mergeLoading ? "Loading..." : "Select PDFs"}
            onFiles={handleAddMergeFiles}
          />

          {mergeItems.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#475569]">
                <span>
                  <strong className="text-[#0F172A]">{mergeItems.length}</strong> files •{" "}
                  <strong className="text-[#0F172A]">{totalMergePages}</strong> total pages •{" "}
                  {formatBytes(totalMergeSize)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMergeItems([]);
                    setMergeDoneMsg(null);
                  }}
                  className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              <ul className="space-y-2">
                {mergeItems.map((item, idx) => (
                  <li
                    key={item.id}
                    draggable
                    onDragStart={() => setDragIndex(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragIndex !== null) moveMergeItem(dragIndex, idx);
                      setDragIndex(null);
                    }}
                    className={`flex items-center justify-between gap-3 rounded-xl border bg-white p-3 transition-all ${
                      dragIndex === idx
                        ? "border-[#2563EB] bg-[#EFF6FF]/40"
                        : "border-[#E2E8F0] hover:border-[#CBD5E1]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <GripVertical className="h-4 w-4 text-[#94A3B8] shrink-0 cursor-grab" />
                      {item.thumbnailUrl ? (
                        <img loading="lazy" decoding="async"
                          src={item.thumbnailUrl}
                          alt={`Preview of ${item.name}`}
                          className="h-12 w-9 shrink-0 rounded-md border border-[#CBD5E1] object-cover bg-white shadow-sm"
                        />
                      ) : (
                        <span className="flex h-12 w-9 shrink-0 items-center justify-center rounded-md bg-[#FEF2F2] text-[#E11D48]">
                          <FileText className="h-4 w-4" />
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F172A] truncate">
                          {idx + 1}. {item.name}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {item.pageCount} page{item.pageCount === 1 ? "" : "s"} •{" "}
                          {formatBytes(item.size)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveMergeItem(idx, idx - 1)}
                        className="rounded-lg border border-[#E2E8F0] p-1.5 hover:bg-[#F8FAFC] disabled:opacity-35 cursor-pointer"
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === mergeItems.length - 1}
                        onClick={() => moveMergeItem(idx, idx + 1)}
                        className="rounded-lg border border-[#E2E8F0] p-1.5 hover:bg-[#F8FAFC] disabled:opacity-35 cursor-pointer"
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMergeItems((prev) => prev.filter((x) => x.id !== item.id))
                        }
                        className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#64748B] hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        aria-label="Remove file"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {mergeDoneMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-sm font-medium text-[#047857]">
                  <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                  <span>{mergeDoneMsg}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleMerge}
                disabled={merging || mergeItems.length < 2}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 hover:bg-[#1D4ED8] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {merging ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                Merge &amp; Download PDF
              </button>
            </div>
          )}
        </div>
      )}

      {/* ---------------- SPLIT TAB ---------------- */}
      {activeTab === "split" && (
        <div className="space-y-5">
          {!splitFile ? (
            <Dropzone
              accept="application/pdf,.pdf"
              title="Drop a PDF here to split or extract pages"
              subtitle="Extract specific ranges (e.g., 1-3, 5) or split every page into separate PDFs as a ZIP."
              buttonLabel="Select PDF"
              onFiles={handleSelectSplitFile}
            />
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#E11D48]">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F172A] truncate">
                      {splitFile.name}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {splitFile.pageCount} pages • {formatBytes(splitFile.size)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSplitFile(null);
                    setSplitResults([]);
                    setRangeBlobResult(null);
                  }}
                  className="text-xs font-medium text-[#2563EB] hover:underline cursor-pointer"
                >
                  Change PDF
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSplitMode("range");
                    setSplitResults([]);
                  }}
                  className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    splitMode === "range"
                      ? "border-[#2563EB] bg-[#EFF6FF]/60 ring-1 ring-[#2563EB]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                  }`}
                >
                  <p className="text-sm font-semibold text-[#0F172A]">Extract page range</p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Combine selected pages (e.g., <code>1-3, 5</code>) into one PDF.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSplitMode("each");
                    setRangeBlobResult(null);
                  }}
                  className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    splitMode === "each"
                      ? "border-[#2563EB] bg-[#EFF6FF]/60 ring-1 ring-[#2563EB]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                  }`}
                >
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Split every page into separate PDFs
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Download pages individually or all at once in a ZIP archive.
                  </p>
                </button>
              </div>

              {splitMode === "range" && (
                <div className="max-w-md space-y-1.5">
                  <label className="block text-sm font-medium text-[#0F172A]">
                    Pages to extract (1–{splitFile.pageCount})
                  </label>
                  <input
                    type="text"
                    value={rangeInput}
                    onChange={(e) => setRangeInput(e.target.value)}
                    placeholder={`e.g. 1-${Math.min(3, splitFile.pageCount)}, ${splitFile.pageCount}`}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                  {(() => {
                    const parsed = parsePageRange(rangeInput, splitFile.pageCount);
                    if (parsed.length === 0) {
                      return (
                        <p className="text-xs text-red-600">
                          No valid pages selected (enter numbers between 1 and {splitFile.pageCount}).
                        </p>
                      );
                    }
                    return (
                      <p className="text-xs font-medium text-[#047857]">
                        Will extract <strong>{parsed.length}</strong> page
                        {parsed.length === 1 ? "" : "s"}:{" "}
                        {parsed.slice(0, 12).join(", ")}
                        {parsed.length > 12 ? "…" : ""}
                      </p>
                    );
                  })()}
                </div>
              )}

              <button
                type="button"
                onClick={handleSplit}
                disabled={splitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 hover:bg-[#1D4ED8] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {splitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Scissors className="h-4 w-4" />
                )}
                {splitMode === "range" ? "Extract Pages" : "Split All Pages"}
              </button>

              {rangeBlobResult && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4">
                  <div>
                    <p className="text-sm font-semibold text-[#047857]">
                      Extracted {rangeBlobResult.pages} page
                      {rangeBlobResult.pages === 1 ? "" : "s"} successfully
                    </p>
                    <p className="text-xs text-[#065F46]">
                      {rangeBlobResult.name} • {formatBytes(rangeBlobResult.blob.size)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadBlob(rangeBlobResult.blob, rangeBlobResult.name)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </button>
                </div>
              )}

              {splitResults.length > 0 && (
                <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {splitResults.length} individual PDFs ready
                    </p>
                    <button
                      type="button"
                      onClick={handleDownloadSplitZip}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                    >
                      <Archive className="h-4 w-4" />
                      Download All as ZIP
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-72 overflow-y-auto thin-scroll pr-1">
                    {splitResults.map((item) => (
                      <div
                        key={item.pageNumber}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0F172A] truncate">
                            Page {item.pageNumber}
                          </p>
                          <p className="text-[11px] text-[#64748B]">{formatBytes(item.size)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => downloadBlob(item.blob, item.name)}
                          className="rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF] cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ---------------- COMPRESS TAB ---------------- */}
      {activeTab === "compress" && (
        <div className="space-y-5">
          {!compressFile ? (
            <Dropzone
              accept="application/pdf,.pdf"
              title="Drop a PDF here to reduce file size"
              subtitle="Compress to a 100KB/200KB target for form uploads, or pick Light, Recommended, or Extreme. Pages are re-encoded locally in your browser."
              buttonLabel="Select PDF"
              onFiles={handleSelectCompressFile}
            />
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#E11D48]">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F172A] truncate">
                      {compressFile.name}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {compressFile.pageCount} pages • Original size:{" "}
                      <strong>{formatBytes(compressFile.size)}</strong>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCompressFile(null);
                    setCompressedResult(null);
                  }}
                  className="text-xs font-medium text-[#2563EB] hover:underline cursor-pointer"
                >
                  Change PDF
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#0F172A]">Compression Level</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {(["light", "recommended", "extreme"] as const).map((lvl) => {
                    const p = COMPRESSION_PRESETS[lvl];
                    const active = compressionLevel === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setCompressionLevel(lvl)}
                        className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                          active
                            ? "border-[#2563EB] bg-[#EFF6FF]/60 ring-1 ring-[#2563EB]"
                            : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-sm font-bold text-[#0F172A]">{p.label}</span>
                          {lvl === "recommended" && (
                            <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#047857]">
                              Best
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-[#64748B]">{p.desc}</p>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setCompressionLevel("target")}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      compressionLevel === "target"
                        ? "border-[#2563EB] bg-[#EFF6FF]/60 ring-1 ring-[#2563EB]"
                        : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                    }`}
                  >
                    <span className="text-sm font-bold text-[#0F172A]">Target KB</span>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Fit a 100KB / 200KB / custom upload limit
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompressionLevel("custom")}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      compressionLevel === "custom"
                        ? "border-[#2563EB] bg-[#EFF6FF]/60 ring-1 ring-[#2563EB]"
                        : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                    }`}
                  >
                    <span className="text-sm font-bold text-[#0F172A]">Custom</span>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Dial scale &amp; JPEG quality manually
                    </p>
                  </button>
                </div>

                {compressionLevel === "target" && (
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
                    <p className="text-xs font-semibold text-[#475569]">
                      Maximum size allowed by your form
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {[100, 200, 500, 1024].map((kb) => (
                        <button
                          key={kb}
                          type="button"
                          onClick={() => setTargetKb(kb)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                            targetKb === kb
                              ? "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]"
                              : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1]"
                          }`}
                        >
                          {kb >= 1024 ? "1 MB" : `${kb} KB`}
                        </button>
                      ))}
                      <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                        Custom
                        <input
                          type="number"
                          min={10}
                          value={targetKb}
                          onChange={(e) => setTargetKb(Math.max(10, Number(e.target.value) || 10))}
                          className="w-24 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                        />
                        KB
                      </label>
                    </div>
                    <p className="text-xs text-[#64748B]">
                      The tool retries stronger settings until the PDF fits your limit, keeping
                      the lightest readable result. Long or photo-heavy PDFs may still not fit a
                      very small target — extract only the needed pages first if so.
                    </p>
                  </div>
                )}

                {compressionLevel === "custom" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-[#475569] mb-1">
                        <span>Resolution Scale</span>
                        <span>{customScale.toFixed(2)}×</span>
                      </div>
                      <input
                        type="range"
                        min={0.6}
                        max={2.0}
                        step={0.05}
                        value={customScale}
                        onChange={(e) => setCustomScale(Number(e.target.value))}
                        className="w-full accent-[#2563EB]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-[#475569] mb-1">
                        <span>JPEG Quality</span>
                        <span>{customQuality}%</span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={95}
                        step={5}
                        value={customQuality}
                        onChange={(e) => setCustomQuality(Number(e.target.value))}
                        className="w-full accent-[#2563EB]"
                      />
                    </div>
                  </div>
                )}

                <label className="inline-flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#334155] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={grayscaleMode}
                    onChange={(e) => setGrayscaleMode(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#2563EB]"
                  />
                  <span>
                    Convert to <strong>Grayscale (B&amp;W)</strong> — saves extra 20–40% on
                    scanned documents &amp; forms
                  </span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleCompress}
                disabled={compressing}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {compressing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Compressing page {compressProgress.current} of {compressProgress.total}…
                  </>
                ) : (
                  <>
                    <FileArchive className="h-4 w-4" />
                    Compress PDF Now
                  </>
                )}
              </button>

              {compressedResult && (
                <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
                    <div className="rounded-xl bg-white/80 p-3.5 border border-[#D1FAE5]">
                      <p className="text-xs font-medium text-[#64748B]">Original Size</p>
                      <p className="mt-0.5 text-lg font-bold text-[#0F172A]">
                        {formatBytes(compressFile.size)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 p-3.5 border border-[#D1FAE5]">
                      <p className="text-xs font-medium text-[#64748B]">Compressed Size</p>
                      <p className="mt-0.5 text-lg font-bold text-[#047857]">
                        {formatBytes(compressedResult.size)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 p-3.5 border border-[#D1FAE5]">
                      <p className="text-xs font-medium text-[#64748B]">Size Saved</p>
                      <p className="mt-0.5 text-lg font-bold text-[#2563EB]">
                        {(() => {
                          const pct = formatSavedPercent(
                            compressFile.size,
                            compressedResult.size
                          );
                          return pct > 0 ? `-${pct}% smaller` : `+${Math.abs(pct)}% (already optimal)`;
                        })()}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#065F46]">
                      {compressedResult.targetKb
                        ? compressedResult.metTarget
                          ? `Fits your ${compressedResult.targetKb} KB limit — check readability before uploading.`
                          : `Smallest readable result is still above ${compressedResult.targetKb} KB. Try grayscale, or extract only the pages the form needs and compress again.`
                        : compressedResult.size >= compressFile.size
                          ? "This PDF was already tightly compressed. Try Extreme mode for further reduction."
                          : "Ready to download — processed locally in your browser."}
                    </p>
                    <button
                      type="button"
                      onClick={() => downloadBlob(compressedResult.blob, compressedResult.name)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      Download Compressed PDF
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

