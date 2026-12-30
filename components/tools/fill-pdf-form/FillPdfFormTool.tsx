"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Download, Loader2, FileWarning, CheckCircle2 } from "lucide-react";
import { PDFDocument, PDFTextField, PDFCheckBox, PDFRadioGroup, PDFDropdown, PDFOptionList } from "pdf-lib";
import { Dropzone } from "@/components/layout/Dropzone";
import { formatBytes, sanitizeFilename, downloadBlob } from "@/lib/format";

type Field = { name: string; kind: "text" | "checkbox" | "radio" | "dropdown" | "other"; options?: string[]; value: string; checked: boolean };
const inputClass = "rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] w-full";
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1.5";

export function FillPdfFormTool() {
  const [file, setFile] = useState<File | null>(null);
  const [fields, setFields] = useState<Field[] | null>(null);
  const [flatten, setFlatten] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ blob: Blob; name: string } | null>(null);

  const handleFiles = useCallback(async (files: File[]) => {
    const f = files[0]; if (!f) return;
    setFile(f); setResult(null); setError(null); setFields(null);
    try {
      const doc = await PDFDocument.load(await f.arrayBuffer());
      const list: Field[] = doc.getForm().getFields().map((field) => {
        const name = field.getName();
        if (field instanceof PDFTextField) return { name, kind: "text", value: field.getText() ?? "", checked: false };
        if (field instanceof PDFCheckBox) return { name, kind: "checkbox", value: "", checked: field.isChecked() };
        if (field instanceof PDFRadioGroup) return { name, kind: "radio", options: field.getOptions(), value: field.getSelected() ?? "", checked: false };
        if (field instanceof PDFDropdown) return { name, kind: "dropdown", options: field.getOptions(), value: field.getSelected()[0] ?? "", checked: false };
        if (field instanceof PDFOptionList) return { name, kind: "dropdown", options: field.getOptions(), value: field.getSelected()[0] ?? "", checked: false };
        return { name, kind: "other", value: "", checked: false };
      });
      setFields(list);
    } catch {
      setError("Could not open this PDF. It may be password-protected — unlock it first — or corrupted.");
    }
  }, []);

  const update = (i: number, patch: Partial<Field>) => setFields((prev) => prev ? prev.map((f, j) => j === i ? { ...f, ...patch } : f) : prev);

  const run = useCallback(async () => {
    if (!file || !fields) return;
    setBusy(true); setError(null); setResult(null);
    try {
      const doc = await PDFDocument.load(await file.arrayBuffer());
      const form = doc.getForm();
      for (const f of fields) {
        try {
          if (f.kind === "text") form.getTextField(f.name).setText(f.value);
          else if (f.kind === "checkbox") { const cb = form.getCheckBox(f.name); if (f.checked) cb.check(); else cb.uncheck(); }
          else if (f.kind === "radio" && f.value) form.getRadioGroup(f.name).select(f.value);
          else if (f.kind === "dropdown" && f.value) { try { form.getDropdown(f.name).select(f.value); } catch { form.getOptionList(f.name).select(f.value); } }
        } catch { /* skip fields that reject a value; rest still fill */ }
      }
      if (flatten) form.flatten();
      const bytes = await doc.save();
      setResult({ blob: new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" }), name: `${sanitizeFilename(file.name, "form")}-filled.pdf` });
    } catch {
      setError("Could not fill this form. Try again, or open it in the PDF Editor and add text manually.");
    } finally { setBusy(false); }
  }, [file, fields, flatten]);

  return (
    <div className="space-y-5">
      <Dropzone accept="application/pdf,.pdf" title="Drop a fillable PDF form here"
        subtitle="Fill form fields in your browser — the form is not uploaded. Works with PDFs that have real form fields."
        buttonLabel={busy ? "Working..." : "Select PDF Form"} onFiles={handleFiles} compact={Boolean(file)} />
      {file && <p className="text-sm text-[#334155]"><span className="font-semibold text-[#0F172A]">{file.name}</span> • {formatBytes(file.size)}{fields ? ` • ${fields.length} form field${fields.length === 1 ? "" : "s"} found` : ""}</p>}
      {fields && fields.length === 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 space-y-2">
          <p className="flex items-start gap-2"><FileWarning className="h-4 w-4 shrink-0 mt-0.5" /><span>This PDF has no fillable form fields — it is a flat document or scan. You can still type on it:</span></p>
          <p className="flex flex-wrap gap-3 font-semibold">
            <Link className="underline" href="/pdf-editor">Open in PDF Editor (Add Text)</Link>
            <Link className="underline" href="/sign-pdf">Sign PDF</Link>
          </p>
        </div>
      )}
      {fields && fields.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((f, i) => (
              <div key={`${f.name}-${i}`}>
                <label className={labelClass} htmlFor={`field-${i}`}>{f.name}</label>
                {f.kind === "text" && <input id={`field-${i}`} className={inputClass} value={f.value} onChange={(e) => update(i, { value: e.target.value })} />}
                {f.kind === "checkbox" && <label className="flex items-center gap-2 text-sm text-[#334155]"><input id={`field-${i}`} type="checkbox" checked={f.checked} onChange={(e) => update(i, { checked: e.target.checked })} /> Tick this box</label>}
                {(f.kind === "radio" || f.kind === "dropdown") && (
                  <select id={`field-${i}`} className={inputClass} value={f.value} onChange={(e) => update(i, { value: e.target.value })}>
                    <option value="">— Select —</option>
                    {(f.options ?? []).map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                )}
                {f.kind === "other" && <p className="text-xs text-[#64748B]">This field type (for example a signature or button field) cannot be filled here — use Sign PDF for signatures.</p>}
              </div>
            ))}
          </div>
          <label className="flex items-start gap-2 text-sm text-[#334155]">
            <input type="checkbox" className="mt-0.5" checked={flatten} onChange={(e) => setFlatten(e.target.checked)} />
            <span><strong>Flatten after filling (recommended for submission)</strong> — answers become fixed text that cannot be accidentally changed. Untick only if the receiver must edit the fields again.</span>
          </label>
          <button type="button" onClick={run} disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}Fill Form &amp; Download
          </button>
        </>
      )}
      {error && <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"><FileWarning className="h-4 w-4 shrink-0 mt-0.5" /><span>{error}</span></div>}
      {result && (
        <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-5 space-y-4">
          <div className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
            <p className="text-sm font-semibold text-[#047857]">Done — {result.name} • {formatBytes(result.blob.size)}. Open it once and check every answer before submitting.</p></div>
          <button type="button" onClick={() => downloadBlob(result.blob, result.name)} className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer"><Download className="h-4 w-4" />Download Filled PDF</button>
        </div>
      )}
    </div>
  );
}
