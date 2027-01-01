"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import {
  Download,
  Loader2,
  Copy,
  CheckCircle2,
  FileText,
  FileWarning,
  ScanText,
  Square,
} from "lucide-react";
import { Dropzone } from "@/components/layout/Dropzone";
import { loadPdfJs, buildPdfDocumentParams, loadHtmlImage } from "@/lib/pdf-utils";
import { formatBytes, sanitizeFilename, downloadBlob, parsePageRange } from "@/lib/format";

/**
 * OCR for scanned PDFs and images, fully client-side.
 *
 * The heavy tesseract.js engine is dynamically imported only when the user
 * presses "Run OCR" on this route, so no other page pays for it. On first
 * use the library downloads its worker script, WebAssembly core, and the
 * chosen language data (English and/or Hindi) from the jsDelivr CDN and
 * caches the language data in the browser. The document itself is rendered
 * and recognised on this device and is never uploaded — this is disclosed
 * in the page copy, FAQs, and Privacy Policy.
 */

type OcrLanguage = "eng" | "hin" | "eng+hin";

const LANGUAGE_OPTIONS: { value: OcrLanguage; label: string; hint: string }[] = [
  { value: "eng", label: "English", hint: "Fastest; best for English-only pages" },
  { value: "hin", label: "Hindi (हिन्दी)", hint: "Devanagari text; printed text works best" },
  { value: "eng+hin", label: "English + Hindi", hint: "Mixed pages; slower, larger first download" },
];

const MAX_FILE_BYTES = 50 * 1024 * 1024;
const MAX_PAGES_PER_RUN = 20;
/** Render target: ~2500px wide pages recognise well without exhausting phone memory. */
const TARGET_PAGE_WIDTH = 2500;

interface SelectedFile {
  file: File;
  kind: "pdf" | "image";
  pageCount: number | null;
}

function isPdf(file: File): boolean {
  return file.type === "application/pdf" || /\.pdf$/i.test(file.name);
}

function isImage(file: File): boolean {
  return /^image\/(png|jpe?g|webp)$/i.test(file.type) || /\.(png|jpe?g|webp)$/i.test(file.name);
}

async function renderPdfPage(
  doc: import("pdfjs-dist").PDFDocumentProxy,
  pageNumber: number
): Promise<HTMLCanvasElement> {
  const page = await doc.getPage(pageNumber);
  const base = page.getViewport({ scale: 1 });
  const scale = Math.min(3.5, Math.max(1.5, TARGET_PAGE_WIDTH / base.width));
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
  return canvas;
}

async function imageFileToCanvas(file: File): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadHtmlImage(url);
    // Upscale small screenshots/photos so characters are large enough to read;
    // cap very large images to protect device memory.
    const scale = Math.min(2, Math.max(0.5, TARGET_PAGE_WIDTH / img.naturalWidth));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not initialise canvas.");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function OcrPdfTool() {
  const [selected, setSelected] = useState<SelectedFile | null>(null);
  const [language, setLanguage] = useState<OcrLanguage>("eng");
  const [pageRange, setPageRange] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [confidence, setConfidence] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const cancelRef = useRef(false);
  const workerRef = useRef<{ terminate: () => Promise<unknown> } | null>(null);

  const handleFiles = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setError(null);
    setText("");
    setConfidence(null);
    setCopied(false);
    setPageRange("");
    if (file.size > MAX_FILE_BYTES) {
      setSelected(null);
      setError(
        `This file is ${formatBytes(file.size)}. OCR runs on your device, so files over 50 MB are not accepted here — split the PDF or compress it first, then OCR it in parts.`
      );
      return;
    }
    if (isImage(file)) {
      setSelected({ file, kind: "image", pageCount: 1 });
      return;
    }
    if (!isPdf(file)) {
      setSelected(null);
      setError("Please choose a PDF, JPG, PNG, or WebP file. HEIC photos should be converted to JPG first.");
      return;
    }
    setSelected({ file, kind: "pdf", pageCount: null });
    let task: import("pdfjs-dist").PDFDocumentLoadingTask | null = null;
    try {
      const pdfjs = await loadPdfJs();
      task = pdfjs.getDocument(buildPdfDocumentParams(new Uint8Array(await file.arrayBuffer())));
      const doc = await task.promise;
      setSelected({ file, kind: "pdf", pageCount: doc.numPages });
    } catch {
      setSelected(null);
      setError(
        "Could not open this PDF. It may be password-protected or corrupted — unlock it first (Unlock PDF) and try again."
      );
    } finally {
      if (task) await task.destroy().catch(() => {});
    }
  }, []);

  const cancel = useCallback(async () => {
    cancelRef.current = true;
    setStatus("Cancelling…");
    if (workerRef.current) {
      await workerRef.current.terminate().catch(() => {});
      workerRef.current = null;
    }
  }, []);

  const runOcr = useCallback(async () => {
    if (!selected || busy) return;
    setError(null);
    setText("");
    setConfidence(null);
    setCopied(false);
    setProgress(0);
    cancelRef.current = false;
    setBusy(true);

    let task: import("pdfjs-dist").PDFDocumentLoadingTask | null = null;
    try {
      // Work out which pages to process before downloading the OCR engine.
      let pages: number[] = [1];
      let doc: import("pdfjs-dist").PDFDocumentProxy | null = null;
      if (selected.kind === "pdf") {
        const pdfjs = await loadPdfJs();
        task = pdfjs.getDocument(
          buildPdfDocumentParams(new Uint8Array(await selected.file.arrayBuffer()))
        );
        doc = await task.promise;
        pages = pageRange.trim()
          ? parsePageRange(pageRange, doc.numPages)
          : Array.from({ length: doc.numPages }, (_, i) => i + 1);
        if (pages.length === 0) {
          setError(`No valid pages in that range. This PDF has ${doc.numPages} page${doc.numPages === 1 ? "" : "s"} — try something like 1-5.`);
          return;
        }
        if (pages.length > MAX_PAGES_PER_RUN) {
          setError(
            `OCR on a phone or laptop browser is slow, so each run is limited to ${MAX_PAGES_PER_RUN} pages. This selection has ${pages.length} pages — enter a page range (for example 1-${MAX_PAGES_PER_RUN}, then ${MAX_PAGES_PER_RUN + 1}-${MAX_PAGES_PER_RUN * 2}) and run it in batches.`
          );
          return;
        }
      }

      setStatus("Loading OCR engine (first use downloads it; your file stays on this device)…");
      const { createWorker } = await import("tesseract.js");
      const worker = await createWorker(language, undefined, {
        logger: (m) => {
          if (m.status === "recognizing text") {
            setProgress(Math.round(m.progress * 100));
          } else if (m.status.includes("loading") || m.status.includes("initializ")) {
            setStatus("Loading OCR engine and language data…");
          }
        },
      });
      workerRef.current = worker;

      const parts: string[] = [];
      const confidences: number[] = [];
      try {
        for (let i = 0; i < pages.length; i++) {
          if (cancelRef.current) break;
          const pageNumber = pages[i];
          setProgress(0);
          setStatus(
            selected.kind === "pdf"
              ? `Reading page ${pageNumber} (${i + 1} of ${pages.length})…`
              : "Reading image…"
          );
          const canvas =
            selected.kind === "pdf" && doc
              ? await renderPdfPage(doc, pageNumber)
              : await imageFileToCanvas(selected.file);
          const { data } = await worker.recognize(canvas);
          const pageText = data.text.trim();
          parts.push(
            selected.kind === "pdf" ? `--- Page ${pageNumber} ---\n${pageText}` : pageText
          );
          if (typeof data.confidence === "number") confidences.push(data.confidence);
          // Show partial results as pages finish, so a long run is never all-or-nothing.
          setText(parts.join("\n\n"));
        }
      } finally {
        await worker.terminate().catch(() => {});
        workerRef.current = null;
      }

      if (cancelRef.current) {
        setStatus("");
        setError("OCR cancelled. Any pages finished before cancelling are shown below.");
        return;
      }

      const joined = parts.join("\n\n");
      const readable = joined.replace(/--- Page \d+ ---/g, "").trim();
      if (readable.length < 10) {
        setText("");
        setError(
          "OCR found almost no readable text. The scan may be too faint, skewed, handwritten, or in a language other than the one selected. Try a clearer, straighter, higher-resolution scan and the matching language option."
        );
        return;
      }
      setText(joined);
      if (confidences.length > 0) {
        setConfidence(Math.round(confidences.reduce((a, b) => a + b, 0) / confidences.length));
      }
      setStatus("");
    } catch (err) {
      if (cancelRef.current) {
        setError("OCR cancelled. Any pages finished before cancelling are shown below.");
      } else {
        console.error(err);
        setError(
          "OCR could not finish. The engine or language data may have failed to download (check your connection and try again), or the file ran out of device memory — try fewer pages at a time."
        );
      }
      setStatus("");
    } finally {
      if (task) await task.destroy().catch(() => {});
      setBusy(false);
      setProgress(0);
    }
  }, [selected, busy, language, pageRange]);

  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;

  return (
    <div className="space-y-5">
      <Dropzone
        accept="application/pdf,.pdf,image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        title="Drop a scanned PDF or image here for OCR"
        subtitle="Scanned PDFs, photos of pages, JPG/PNG/WebP images. Recognition runs in your browser — the file is not uploaded."
        buttonLabel={busy ? "Working…" : "Select PDF or image"}
        onFiles={handleFiles}
        compact={Boolean(selected)}
      />

      {selected && (
        <div className="space-y-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 shrink-0 text-[#E11D48]" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{selected.file.name}</p>
              <p className="text-xs text-[#64748B]">
                {formatBytes(selected.file.size)}
                {selected.kind === "pdf"
                  ? selected.pageCount
                    ? ` • ${selected.pageCount} page${selected.pageCount === 1 ? "" : "s"}`
                    : " • reading pages…"
                  : " • image"}
              </p>
            </div>
          </div>

          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Text language
            </legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {LANGUAGE_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                    language === option.value
                      ? "border-[#2563EB] bg-[#EFF6FF]"
                      : "border-[#E2E8F0] bg-white hover:border-[#93C5FD]"
                  }`}
                >
                  <span className="flex items-center gap-2 font-semibold text-[#0F172A]">
                    <input
                      type="radio"
                      name="ocr-language"
                      value={option.value}
                      checked={language === option.value}
                      onChange={() => setLanguage(option.value)}
                      disabled={busy}
                      className="accent-[#2563EB]"
                    />
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-[#64748B]">{option.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {selected.kind === "pdf" && selected.pageCount !== null && selected.pageCount > 1 && (
            <div>
              <label
                className="block text-xs font-semibold uppercase tracking-wider text-[#64748B]"
                htmlFor="ocr-page-range"
              >
                Pages (blank = all, max {MAX_PAGES_PER_RUN} per run)
              </label>
              <input
                id="ocr-page-range"
                type="text"
                inputMode="numeric"
                placeholder={`e.g. 1-5 or 2,4,7 (PDF has ${selected.pageCount} pages)`}
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                disabled={busy}
                className="mt-2 w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm text-[#0F172A] sm:max-w-sm"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {!busy ? (
              <button
                type="button"
                onClick={runOcr}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                <ScanText className="h-4 w-4" /> Run OCR
              </button>
            ) : (
              <button
                type="button"
                onClick={cancel}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold hover:border-[#E11D48] hover:text-[#E11D48] cursor-pointer"
              >
                <Square className="h-4 w-4" /> Cancel
              </button>
            )}
            {busy && (
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#2563EB]">
                <Loader2 className="h-4 w-4 animate-spin" />
                {status}
                {progress > 0 ? ` ${progress}%` : ""}
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-[#64748B]">
            First use downloads the OCR engine and language data (a few MB) to your browser and
            caches the language data for next time. Your document is not uploaded. Keep this tab
            open — each page can take from a few seconds to a minute on a phone.
          </p>
        </div>
      )}

      {error && (
        <div className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <FileWarning className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {text && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <label
              className="block text-xs font-semibold uppercase tracking-wider text-[#64748B]"
              htmlFor="ocr-text"
            >
              Recognised text (editable — proofread before using)
            </label>
            <span className="text-xs text-[#64748B]">
              ~{words.toLocaleString("en-IN")} words
              {confidence !== null ? ` • average recognition confidence ${confidence}%` : ""}
            </span>
          </div>
          <textarea
            id="ocr-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={14}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white p-4 text-sm leading-relaxed text-[#0F172A]"
          />
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                downloadBlob(
                  new Blob([text], { type: "text/plain;charset=utf-8" }),
                  `${sanitizeFilename(selected?.file.name ?? "document", "document")}-ocr.txt`
                )
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer"
            >
              <Download className="h-4 w-4" /> Download .txt
            </button>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(text).catch(() => {});
                setCopied(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold hover:border-[#2563EB] cursor-pointer"
            >
              {copied ? (
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}{" "}
              {copied ? "Copied" : "Copy text"}
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[#64748B]">
            Need this as a document? Paste the corrected text into Word or Google Docs. If your
            PDF already has selectable text,{" "}
            <Link href="/pdf-to-text" className="font-semibold text-[#2563EB] underline">
              PDF to Text
            </Link>{" "}
            or{" "}
            <Link href="/pdf-to-word" className="font-semibold text-[#2563EB] underline">
              PDF to Word
            </Link>{" "}
            will be faster and exact.
          </p>
        </div>
      )}
    </div>
  );
}
