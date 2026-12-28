"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import {
  ImageUp,
  FileImage,
  ArrowLeft,
  ArrowRight,
  Trash2,
  Download,
  Archive,
  Loader2,
  AlertCircle,
  FileText,
} from "lucide-react";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { Dropzone } from "@/components/layout/Dropzone";
import { loadPdfJs, buildPdfDocumentParams, fileToImageBytes } from "@/lib/pdf-utils";
import { downloadBlob, formatBytes, sanitizeFilename, parsePageRange, uid } from "@/lib/format";

export type ConverterMode = "images-to-pdf" | "pdf-to-jpg";

interface ImageItem {
  id: string;
  file: File;
  name: string;
  size: number;
  previewUrl: string;
}

interface RenderedPage {
  pageNumber: number;
  blob: Blob;
  url: string;
  size: number;
  width: number;
  height: number;
  filename: string;
}

const PAGE_SIZES = {
  a4: { label: "A4 (210 × 297 mm)", width: 595.28, height: 841.89 },
  letter: { label: "Letter (8.5 × 11 in)", width: 612, height: 792 },
  fit: { label: "Fit Image", width: 0, height: 0 },
};

export function PdfImageConverterTool({
  defaultMode = "images-to-pdf",
}: {
  defaultMode?: ConverterMode;
}) {
  const [mode, setMode] = useState<ConverterMode>(defaultMode);
  const [error, setError] = useState<string | null>(null);

  // Images -> PDF state
  const [images, setImages] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<"a4" | "letter" | "fit">("a4");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [marginPts, setMarginPts] = useState(24);
  const [grayscalePdf, setGrayscalePdf] = useState(false);
  const [buildingPdf, setBuildingPdf] = useState(false);

  // PDF -> JPG/PNG state
  const [pdfFile, setPdfFile] = useState<{
    name: string;
    size: number;
    pageCount: number;
    bytes: Uint8Array;
  } | null>(null);
  const [pageRangeInput, setPageRangeInput] = useState("");
  const [outputFormat, setOutputFormat] = useState<"jpeg" | "png">("jpeg");
  const [scale, setScale] = useState(2);
  const [jpegQuality, setJpegQuality] = useState(0.9);
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [renderedPages, setRenderedPages] = useState<RenderedPage[]>([]);

  const createdUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = createdUrlsRef.current;
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const handleAddImages = useCallback((files: File[]) => {
    setError(null);
    const valid = files.filter((f) => f.type.startsWith("image/"));
    if (valid.length === 0) {
      setError("Please select JPG, PNG, or WebP images.");
      return;
    }
    const nextItems: ImageItem[] = valid.map((file) => {
      const previewUrl = URL.createObjectURL(file);
      createdUrlsRef.current.push(previewUrl);
      return {
        id: uid("img"),
        file,
        name: file.name,
        size: file.size,
        previewUrl,
      };
    });
    setImages((prev) => [...prev, ...nextItems]);
  }, []);

  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const handleBuildPdf = async () => {
    if (images.length === 0) return;
    setBuildingPdf(true);
    setError(null);
    try {
      const pdfDoc = await PDFDocument.create();

      for (const item of images) {
        let info = await fileToImageBytes(item.file);
        if (grayscalePdf) {
          const url = URL.createObjectURL(item.file);
          try {
            const imgEl = await new Promise<HTMLImageElement>((resolve, reject) => {
              const el = new Image();
              el.onload = () => resolve(el);
              el.onerror = () => reject(new Error("Image load failed"));
              el.src = url;
            });
            const c = document.createElement("canvas");
            c.width = imgEl.naturalWidth;
            c.height = imgEl.naturalHeight;
            const cx = c.getContext("2d");
            if (cx) {
              cx.filter = "grayscale(100%)";
              cx.fillStyle = "#FFFFFF";
              cx.fillRect(0, 0, c.width, c.height);
              cx.drawImage(imgEl, 0, 0);
              const blob = await new Promise<Blob>((resolve, reject) => {
                c.toBlob(
                  (b) => (b ? resolve(b) : reject(new Error("Grayscale encode failed"))),
                  "image/jpeg",
                  0.85
                );
              });
              info = {
                bytes: new Uint8Array(await blob.arrayBuffer()),
                format: "jpg",
                width: c.width,
                height: c.height,
              };
            }
          } finally {
            URL.revokeObjectURL(url);
          }
        }
        const embedded =
          info.format === "jpg"
            ? await pdfDoc.embedJpg(info.bytes)
            : await pdfDoc.embedPng(info.bytes);

        if (pageSize === "fit") {
          const pad = marginPts;
          const pageW = info.width + pad * 2;
          const pageH = info.height + pad * 2;
          const page = pdfDoc.addPage([pageW, pageH]);
          page.drawImage(embedded, {
            x: pad,
            y: pad,
            width: info.width,
            height: info.height,
          });
        } else {
          const base = PAGE_SIZES[pageSize];
          const pageW = orientation === "portrait" ? base.width : base.height;
          const pageH = orientation === "portrait" ? base.height : base.width;
          const maxW = Math.max(50, pageW - marginPts * 2);
          const maxH = Math.max(50, pageH - marginPts * 2);

          const ratio = Math.min(maxW / info.width, maxH / info.height);
          const drawW = info.width * ratio;
          const drawH = info.height * ratio;
          const x = (pageW - drawW) / 2;
          const y = (pageH - drawH) / 2;

          const page = pdfDoc.addPage([pageW, pageH]);
          page.drawImage(embedded, { x, y, width: drawW, height: drawH });
        }
      }

      const outBytes = await pdfDoc.save();
      const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: "application/pdf" });
      downloadBlob(blob, "ilovesmallpdf-images.pdf");
    } catch (err) {
      console.error(err);
      setError("Could not build PDF from images. Please verify all files are valid images.");
    } finally {
      setBuildingPdf(false);
    }
  };

  // ---------------- PDF -> JPG / PNG ----------------
  const handleSelectPdf = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setError(null);
    setRenderedPages([]);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const pdfjs = await loadPdfJs();
      const loadingTask = pdfjs.getDocument(buildPdfDocumentParams(bytes));
      const doc = await loadingTask.promise;
      setPdfFile({ name: file.name, size: file.size, pageCount: doc.numPages, bytes });
      await loadingTask.destroy().catch(() => {});
    } catch (err) {
      console.error(err);
      setError("Could not read this PDF file.");
    }
  }, []);

  const handleConvertPdfToImages = async () => {
    if (!pdfFile) return;
    setConverting(true);
    setError(null);
    // Clean previous object URLs
    renderedPages.forEach((p) => URL.revokeObjectURL(p.url));
    setRenderedPages([]);
    setProgress({ current: 0, total: pdfFile.pageCount });

    try {
      const pdfjs = await loadPdfJs();
      const loadingTask = pdfjs.getDocument(buildPdfDocumentParams(pdfFile.bytes));
      const doc = await loadingTask.promise;
      const base = sanitizeFilename(pdfFile.name, "page");
      const ext = outputFormat === "jpeg" ? "jpg" : "png";
      const mime = outputFormat === "jpeg" ? "image/jpeg" : "image/png";
      const selectedPages = pageRangeInput.trim()
        ? parsePageRange(pageRangeInput, doc.numPages)
        : Array.from({ length: doc.numPages }, (_, k) => k + 1);

      if (selectedPages.length === 0) {
        setError(`Enter a valid page range between 1 and ${doc.numPages} (or leave blank for all pages).`);
        setConverting(false);
        return;
      }

      setProgress({ current: 0, total: selectedPages.length });
      const results: RenderedPage[] = [];

      for (let idx = 0; idx < selectedPages.length; idx++) {
        const i = selectedPages[idx];
        setProgress({ current: idx + 1, total: selectedPages.length });
        const page = await doc.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        await page.render({ canvas, viewport }).promise;

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => (b ? resolve(b) : reject(new Error("Image encoding failed"))),
            mime,
            outputFormat === "jpeg" ? jpegQuality : undefined
          );
        });
        const url = URL.createObjectURL(blob);
        createdUrlsRef.current.push(url);
        results.push({
          pageNumber: i,
          blob,
          url,
          size: blob.size,
          width: canvas.width,
          height: canvas.height,
          filename: `${base}-page-${i}.${ext}`,
        });
      }

      await loadingTask.destroy().catch(() => {});
      setRenderedPages(results);
    } catch (err) {
      console.error(err);
      setError("Failed to convert PDF pages to images.");
    } finally {
      setConverting(false);
    }
  };

  const handleDownloadAllZip = async () => {
    if (!pdfFile || renderedPages.length === 0) return;
    const zip = new JSZip();
    for (const p of renderedPages) {
      zip.file(p.filename, p.blob);
    }
    const zipBlob = await zip.generateAsync({ type: "blob" });
    downloadBlob(
      zipBlob,
      `${sanitizeFilename(pdfFile.name, "pdf")}-${outputFormat === "jpeg" ? "jpg" : "png"}.zip`
    );
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-1.5 max-w-lg mx-auto">
        <button
          type="button"
          onClick={() => {
            setMode("images-to-pdf");
            setError(null);
          }}
          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            mode === "images-to-pdf"
              ? "bg-white text-[#2563EB] shadow-sm"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          <ImageUp className="h-4 w-4 shrink-0" />
          Images to PDF
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("pdf-to-jpg");
            setError(null);
          }}
          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            mode === "pdf-to-jpg"
              ? "bg-white text-[#2563EB] shadow-sm"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          <FileImage className="h-4 w-4 shrink-0" />
          PDF to JPG / PNG
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ---------------- IMAGES TO PDF ---------------- */}
      {mode === "images-to-pdf" && (
        <div className="space-y-5">
          <Dropzone
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            multiple
            compact={images.length > 0}
            title={
              images.length > 0
                ? "Add more images"
                : "Drop JPG, PNG, or WebP images here"
            }
            subtitle="Combine photos, receipts, or scanned pages into one clean printable PDF."
            buttonLabel="Select Images"
            onFiles={handleAddImages}
          />

          {images.length > 0 && (
            <div className="space-y-5">
              {/* Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Page Size
                  </label>
                  <select
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value as "a4" | "letter" | "fit")}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                  >
                    <option value="a4">A4 (210 × 297 mm)</option>
                    <option value="letter">Letter (8.5 × 11 in)</option>
                    <option value="fit">Fit Image (Original Size)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Orientation
                  </label>
                  <select
                    value={orientation}
                    disabled={pageSize === "fit"}
                    onChange={(e) =>
                      setOrientation(e.target.value as "portrait" | "landscape")
                    }
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] disabled:opacity-50"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Margin ({marginPts} pt)
                  </label>
                  <select
                    value={marginPts}
                    onChange={(e) => setMarginPts(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                  >
                    <option value={0}>None (0 pt)</option>
                    <option value={16}>Small (16 pt)</option>
                    <option value={24}>Medium (24 pt)</option>
                    <option value={40}>Large (40 pt)</option>
                  </select>
                </div>

                <label className="sm:col-span-3 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#334155] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={grayscalePdf}
                    onChange={(e) => setGrayscalePdf(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#2563EB]"
                  />
                  Convert scans to Black &amp; White (Grayscale) for cleaner &amp; smaller PDFs
                </label>
              </div>

              {/* Reorderable Thumbnails */}
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>{images.length} image(s) queued — use arrows to reorder</span>
                <button
                  type="button"
                  onClick={() => setImages([])}
                  className="font-medium text-red-600 hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {images.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[3/4] bg-[#F1F5F9] flex items-center justify-center p-2">
                      <img loading="lazy" decoding="async"
                        src={item.previewUrl}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain rounded"
                      />
                      <span className="absolute top-1.5 left-1.5 rounded-md bg-[#0F172A]/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {idx + 1}
                      </span>
                    </div>
                    <div className="p-2 border-t border-[#E2E8F0] space-y-1.5">
                      <p className="text-[11px] font-medium text-[#0F172A] truncate">
                        {item.name}
                      </p>
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveImage(idx, idx - 1)}
                            className="rounded border border-[#E2E8F0] p-1 hover:bg-[#F8FAFC] disabled:opacity-35 cursor-pointer"
                            aria-label="Move left"
                          >
                            <ArrowLeft className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === images.length - 1}
                            onClick={() => moveImage(idx, idx + 1)}
                            className="rounded border border-[#E2E8F0] p-1 hover:bg-[#F8FAFC] disabled:opacity-35 cursor-pointer"
                            aria-label="Move right"
                          >
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setImages((prev) => prev.filter((x) => x.id !== item.id))
                          }
                          className="rounded border border-[#E2E8F0] p-1 text-[#64748B] hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          aria-label="Remove image"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleBuildPdf}
                disabled={buildingPdf}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {buildingPdf ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                Create &amp; Download PDF
              </button>
            </div>
          )}
        </div>
      )}

      {/* ---------------- PDF TO JPG / PNG ---------------- */}
      {mode === "pdf-to-jpg" && (
        <div className="space-y-5">
          {!pdfFile ? (
            <Dropzone
              accept="application/pdf,.pdf"
              title="Drop a PDF here to convert to JPG or PNG"
              subtitle="Export crisp individual page images or download every page in one ZIP file."
              buttonLabel="Select PDF"
              onFiles={handleSelectPdf}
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
                      {pdfFile.name}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {pdfFile.pageCount} pages • {formatBytes(pdfFile.size)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPdfFile(null);
                    setRenderedPages([]);
                  }}
                  className="text-xs font-medium text-[#2563EB] hover:underline cursor-pointer"
                >
                  Change PDF
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Page Range (optional)
                  </label>
                  <input
                    type="text"
                    value={pageRangeInput}
                    onChange={(e) => setPageRangeInput(e.target.value)}
                    placeholder={`All (1-${pdfFile.pageCount})`}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Image Format
                  </label>
                  <select
                    value={outputFormat}
                    onChange={(e) => setOutputFormat(e.target.value as "jpeg" | "png")}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                  >
                    <option value="jpeg">JPG (Smaller Size)</option>
                    <option value="png">PNG (Lossless Sharp Text)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Render Scale ({scale}×)
                  </label>
                  <select
                    value={scale}
                    onChange={(e) => setScale(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
                  >
                    <option value={1}>1× (Standard Screen)</option>
                    <option value={1.5}>1.5× (Balanced)</option>
                    <option value={2}>2× (High Resolution)</option>
                    <option value={3}>3× (Ultra Crisp / Print)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    {outputFormat === "jpeg"
                      ? `JPG Quality (${Math.round(jpegQuality * 100)}%)`
                      : "PNG Quality (Lossless)"}
                  </label>
                  <input
                    type="range"
                    min={0.4}
                    max={1}
                    step={0.05}
                    disabled={outputFormat === "png"}
                    value={jpegQuality}
                    onChange={(e) => setJpegQuality(Number(e.target.value))}
                    className="w-full accent-[#2563EB] disabled:opacity-40 mt-2"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleConvertPdfToImages}
                disabled={converting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {converting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Rendering page {progress.current} of {progress.total}…
                  </>
                ) : (
                  <>
                    <FileImage className="h-4 w-4" />
                    Convert to {outputFormat === "jpeg" ? "JPG" : "PNG"}
                  </>
                )}
              </button>

              {renderedPages.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-4">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {renderedPages.length} image{renderedPages.length === 1 ? "" : "s"} ready
                    </p>
                    <button
                      type="button"
                      onClick={handleDownloadAllZip}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer"
                    >
                      <Archive className="h-4 w-4" />
                      Download All as ZIP
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {renderedPages.map((p) => (
                      <div
                        key={p.pageNumber}
                        className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden"
                      >
                        <div className="aspect-[3/4] bg-[#F1F5F9] flex items-center justify-center p-2">
                          <img loading="lazy" decoding="async"
                            src={p.url}
                            alt={`Page ${p.pageNumber}`}
                            className="max-h-full max-w-full object-contain rounded shadow-sm bg-white"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] p-3">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#0F172A]">
                              Page {p.pageNumber}
                            </p>
                            <p className="text-[11px] text-[#64748B]">
                              {p.width}×{p.height} px • {formatBytes(p.size)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => downloadBlob(p.blob, p.filename)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Save
                          </button>
                        </div>
                      </div>
                    ))}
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

