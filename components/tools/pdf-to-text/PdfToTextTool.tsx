"use client";

import { useState, useCallback } from "react";
import { Download, Loader2, Copy, CheckCircle2, FileText, FileWarning } from "lucide-react";
import { Dropzone } from "@/components/layout/Dropzone";
import { loadPdfJs, buildPdfDocumentParams } from "@/lib/pdf-utils";
import { formatBytes, sanitizeFilename, downloadBlob } from "@/lib/format";

interface TextItemLike { str: string; transform: number[]; hasEOL?: boolean }

function itemsToText(items: TextItemLike[]): string {
  const sorted = [...items].filter((i) => i.str.length > 0).sort((a, b) => {
    const dy = b.transform[5] - a.transform[5];
    return Math.abs(dy) > 2 ? dy : a.transform[4] - b.transform[4];
  });
  const lines: string[] = [];
  let current = "";
  let currentY: number | null = null;
  for (const item of sorted) {
    const y = item.transform[5];
    if (currentY === null || Math.abs(currentY - y) > 2) {
      if (current.trim()) lines.push(current.trim());
      current = item.str;
      currentY = y;
    } else {
      current += (current.endsWith(" ") || item.str.startsWith(" ") ? "" : " ") + item.str;
    }
    if (item.hasEOL) { if (current.trim()) lines.push(current.trim()); current = ""; currentY = null; }
  }
  if (current.trim()) lines.push(current.trim());
  return lines.join("\n");
}

export function PdfToTextTool() {
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [pages, setPages] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleFiles = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setError(null); setText(""); setCopied(false);
    setFileInfo({ name: file.name, size: file.size });
    setBusy(true);
    let task: import("pdfjs-dist").PDFDocumentLoadingTask | null = null;
    try {
      const pdfjs = await loadPdfJs();
      task = pdfjs.getDocument(buildPdfDocumentParams(new Uint8Array(await file.arrayBuffer())));
      const doc = await task.promise;
      const parts: string[] = [];
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const items = content.items.filter((it): it is typeof it & TextItemLike => "str" in it) as TextItemLike[];
        parts.push(`--- Page ${i} ---\n${itemsToText(items)}`);
      }
      const joined = parts.join("\n\n");
      if (joined.replace(/--- Page \d+ ---/g, "").trim().length < 20) {
        setError("No selectable text found. This PDF is probably a scan or photo of pages — use the OCR PDF tool (/ocr-pdf) to recognise English or Hindi text from it, then proofread the result.");
        return;
      }
      setText(joined); setPages(doc.numPages);
    } catch {
      setError("Could not read this PDF. It may be password-protected or corrupted — unlock it first and try again.");
    } finally {
      if (task) await task.destroy().catch(() => {});
      setBusy(false);
    }
  }, []);

  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;

  return (
    <div className="space-y-5">
      <Dropzone accept="application/pdf,.pdf" title="Drop a PDF here to extract its text"
        subtitle="Works with PDFs that have selectable text. Extraction runs in your browser — the file is not uploaded."
        buttonLabel={busy ? "Extracting..." : "Select PDF"} onFiles={handleFiles} compact={Boolean(fileInfo)} />
      {fileInfo && (
        <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <FileText className="h-5 w-5 text-[#E11D48]" />
          <div className="min-w-0"><p className="truncate text-sm font-semibold">{fileInfo.name}</p>
          <p className="text-xs text-[#64748B]">{formatBytes(fileInfo.size)}{pages ? ` • ${pages} pages • ~${words.toLocaleString("en-IN")} words` : ""}</p></div>
          {busy && <Loader2 className="ml-auto h-5 w-5 animate-spin text-[#2563EB]" />}
        </div>
      )}
      {error && <div className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"><FileWarning className="h-4 w-4 shrink-0" />{error}</div>}
      {text && (
        <div className="space-y-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#64748B]" htmlFor="extracted-text">Extracted text (editable)</label>
          <textarea id="extracted-text" value={text} onChange={(e) => setText(e.target.value)} rows={14}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white p-4 text-sm leading-relaxed text-[#0F172A]" />
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => downloadBlob(new Blob([text], { type: "text/plain;charset=utf-8" }), `${sanitizeFilename(fileInfo?.name ?? "document", "document")}.txt`)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer">
              <Download className="h-4 w-4" /> Download .txt
            </button>
            <button type="button" onClick={async () => { await navigator.clipboard.writeText(text).catch(() => {}); setCopied(true); }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold hover:border-[#2563EB] cursor-pointer">
              {copied ? <CheckCircle2 className="h-4 w-4 text-[#10B981]" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy text"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
