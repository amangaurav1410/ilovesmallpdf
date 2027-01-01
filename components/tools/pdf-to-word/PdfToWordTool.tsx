"use client";

import { useState, useCallback } from "react";
import {
  Download,
  Loader2,
  AlertCircle,
  CheckCircle2,
  FileText,
  FileWarning,
} from "lucide-react";
import { Dropzone } from "@/components/layout/Dropzone";
import { loadPdfJs, buildPdfDocumentParams } from "@/lib/pdf-utils";
import { buildDocxBlob, type DocxParagraph, type DocxRun } from "@/lib/docx";
import { formatBytes, sanitizeFilename, downloadBlob } from "@/lib/format";

interface TextItemLike {
  str: string;
  transform: number[];
  width: number;
  height: number;
  fontName: string;
  hasEOL?: boolean;
}

interface Line {
  y: number;
  fontSize: number;
  runs: DocxRun[];
  text: string;
}

function isBold(fontName: string): boolean {
  return /bold|black|heavy|semibold/i.test(fontName);
}
function isItalic(fontName: string): boolean {
  return /italic|oblique/i.test(fontName);
}

function itemsToLines(items: TextItemLike[]): Line[] {
  const sorted = [...items]
    .filter((i) => i.str.length > 0)
    .sort((a, b) => {
      const dy = b.transform[5] - a.transform[5];
      if (Math.abs(dy) > 2) return dy;
      return a.transform[4] - b.transform[4];
    });

  const lines: Line[] = [];
  for (const item of sorted) {
    const y = item.transform[5];
    const fontSize =
      Math.hypot(item.transform[1], item.transform[3]) || item.height || 10;
    const last = lines[lines.length - 1];
    if (last && Math.abs(last.y - y) <= Math.max(2, fontSize * 0.4)) {
      const needsSpace =
        last.text.length > 0 &&
        !last.text.endsWith(" ") &&
        !item.str.startsWith(" ");
      const text = (needsSpace ? " " : "") + item.str;
      last.runs.push({
        text,
        bold: isBold(item.fontName),
        italic: isItalic(item.fontName),
      });
      last.text += text;
      last.fontSize = Math.max(last.fontSize, fontSize);
    } else {
      lines.push({
        y,
        fontSize,
        runs: [
          {
            text: item.str,
            bold: isBold(item.fontName),
            italic: isItalic(item.fontName),
          },
        ],
        text: item.str,
      });
    }
  }
  return lines;
}

function linesToParagraphs(lines: Line[], bodySize: number): DocxParagraph[] {
  const paragraphs: DocxParagraph[] = [];
  let current: DocxParagraph | null = null;
  let prev: Line | null = null;

  const flush = () => {
    if (current && current.runs.some((r) => r.text.trim())) {
      paragraphs.push(current);
    }
    current = null;
  };

  for (const line of lines) {
    const heading: 0 | 1 | 2 =
      line.fontSize >= bodySize * 1.45 && line.text.trim().length <= 120
        ? 1
        : line.fontSize >= bodySize * 1.22 && line.text.trim().length <= 120
          ? 2
          : 0;
    const gap = prev ? prev.y - line.y : 0;
    const bigGap = prev !== null && gap > Math.max(prev.fontSize, line.fontSize) * 1.7;

    if (heading > 0) {
      flush();
      paragraphs.push({ runs: line.runs, heading });
    } else if (!current || bigGap) {
      flush();
      current = { runs: [...line.runs], heading: 0 };
    } else {
      // Continue the paragraph; join hyphenated line breaks without a space.
      const lastRun = current.runs[current.runs.length - 1];
      if (lastRun && lastRun.text.endsWith("-")) {
        lastRun.text = lastRun.text.slice(0, -1);
        current.runs.push(...line.runs);
      } else {
        current.runs.push({ text: " " }, ...line.runs);
      }
    }
    prev = line;
  }
  flush();
  return paragraphs;
}

export function PdfToWordTool() {
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(
    null
  );
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    blob: Blob;
    name: string;
    pages: number;
    paragraphs: number;
    words: number;
  } | null>(null);

  const handleFiles = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setError(null);
    setResult(null);
    setFileInfo({ name: file.name, size: file.size });
    setConverting(true);
    setProgress({ current: 0, total: 0 });

    let task: import("pdfjs-dist").PDFDocumentLoadingTask | null = null;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const pdfjs = await loadPdfJs();
      task = pdfjs.getDocument(buildPdfDocumentParams(bytes));
      const doc = await task.promise;
      setProgress({ current: 0, total: doc.numPages });

      const pageLines: Line[][] = [];
      const allSizes: number[] = [];
      for (let i = 1; i <= doc.numPages; i++) {
        setProgress({ current: i, total: doc.numPages });
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const items = content.items.filter(
          (item): item is typeof item & TextItemLike => "str" in item
        ) as TextItemLike[];
        const lines = itemsToLines(items);
        lines.forEach((l) => allSizes.push(l.fontSize));
        pageLines.push(lines);
      }

      const totalChars = pageLines
        .flat()
        .reduce((sum, l) => sum + l.text.trim().length, 0);
      if (totalChars < 20) {
        setError(
          "No selectable text found in this PDF. It is probably a scan or image-only file — use the OCR PDF tool (/ocr-pdf) to recognise English or Hindi text from it and paste the proofread text into a document. For small in-place changes, try the PDF Editor."
        );
        return;
      }

      const sortedSizes = [...allSizes].sort((a, b) => a - b);
      const bodySize = sortedSizes[Math.floor(sortedSizes.length / 2)] || 10;

      const paragraphs: DocxParagraph[] = [];
      pageLines.forEach((lines, index) => {
        const paras = linesToParagraphs(lines, bodySize);
        if (index > 0 && paras.length > 0) paras[0].pageBreakBefore = true;
        paragraphs.push(...paras);
      });

      const blob = await buildDocxBlob(paragraphs);
      const words = paragraphs
        .flatMap((p) => p.runs.map((r) => r.text).join(" "))
        .join(" ")
        .split(/\s+/)
        .filter(Boolean).length;
      setResult({
        blob,
        name: `${sanitizeFilename(file.name, "document")}.docx`,
        pages: doc.numPages,
        paragraphs: paragraphs.length,
        words,
      });
    } catch (err) {
      console.error(err);
      setError(
        "Could not convert this PDF. It may be password-protected or corrupted — unlock it first and try again."
      );
    } finally {
      if (task) await task.destroy().catch(() => {});
      setConverting(false);
    }
  }, []);

  return (
    <div className="space-y-5">
      <Dropzone
        accept="application/pdf,.pdf"
        title="Drop a PDF here to convert to Word"
        subtitle="Works with PDFs that have selectable text. Conversion runs in your browser — the file is not uploaded. Scanned PDFs: use OCR PDF first."
        buttonLabel={converting ? "Converting..." : "Select PDF"}
        onFiles={handleFiles}
        compact={Boolean(fileInfo)}
      />

      {fileInfo && (
        <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#E11D48]">
            <FileText className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0F172A] truncate">
              {fileInfo.name}
            </p>
            <p className="text-xs text-[#64748B]">{formatBytes(fileInfo.size)}</p>
          </div>
          {converting && (
            <span className="ml-auto inline-flex items-center gap-2 text-sm font-medium text-[#2563EB]">
              <Loader2 className="h-4 w-4 animate-spin" />
              {progress.total > 0
                ? `Reading page ${progress.current} of ${progress.total}…`
                : "Reading PDF…"}
            </span>
          )}
        </div>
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
            <div>
              <p className="text-sm font-semibold text-[#047857]">
                Converted {result.pages} page{result.pages === 1 ? "" : "s"} into{" "}
                {result.paragraphs} paragraphs (~{result.words.toLocaleString("en-IN")}{" "}
                words)
              </p>
              <p className="mt-1 text-xs text-[#065F46]">
                {result.name} • {formatBytes(result.blob.size)} — open it in Word,
                Google Docs, or LibreOffice and check tables, columns, and headers
                against the original PDF.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, result.name)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download Word (.docx)
          </button>
        </div>
      )}

      {!fileInfo && !error && (
        <p className="flex items-start gap-2 text-xs leading-relaxed text-[#64748B]">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>
            Quick check: if you can highlight and copy words in your PDF reader, this
            converter can read them. If the PDF is a photo or scan of a page, it has
            no text layer and needs OCR first.
          </span>
        </p>
      )}
    </div>
  );
}
