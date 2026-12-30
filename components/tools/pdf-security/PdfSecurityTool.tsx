"use client";

import { useState, useCallback } from "react";
import { Download, Loader2, FileText, FileWarning, CheckCircle2, Lock, LockOpen } from "lucide-react";
import { Dropzone } from "@/components/layout/Dropzone";
import { formatBytes, sanitizeFilename, downloadBlob } from "@/lib/format";

const inputClass = "rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] w-full";
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1.5";

export function PdfSecurityTool({ mode }: { mode: "protect" | "unlock" }) {
  const protect = mode === "protect";
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ blob: Blob; name: string } | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    if (!files[0]) return;
    setFile(files[0]); setResult(null); setError(null);
  }, []);

  const run = useCallback(async () => {
    if (!file) return;
    if (protect && password.length < 4) { setError("Choose a password of at least 4 characters. Longer is stronger — a phrase you can share safely with the recipient."); return; }
    if (protect && password !== confirm) { setError("The two passwords do not match. Type the same password in both boxes."); return; }
    if (!protect && !password) { setError("Enter the PDF's current password. This tool removes a password you know — it cannot recover or crack a forgotten one."); return; }
    setBusy(true); setError(null); setResult(null);
    try {
      const { PDFDocument } = await import("@cantoo/pdf-lib");
      const bytes = new Uint8Array(await file.arrayBuffer());
      let out: Uint8Array;
      if (protect) {
        let doc;
        try { doc = await PDFDocument.load(bytes); }
        catch { throw new Error("This PDF could not be opened. It may already be password-protected — unlock it first — or corrupted."); }
        doc.encrypt({ userPassword: password, ownerPassword: password, algorithm: "AES-256" });
        out = await doc.save();
      } else {
        let doc;
        try { doc = await PDFDocument.load(bytes, { password }); }
        catch { throw new Error("That password did not open this PDF. Check Caps Lock and try the exact password — this tool cannot recover a forgotten password."); }
        // Saving the decrypted document directly keeps its encryption dictionary,
        // so copy the pages into a fresh unencrypted document instead.
        const fresh = await PDFDocument.create();
        const copied = await fresh.copyPages(doc, doc.getPageIndices());
        copied.forEach((page) => fresh.addPage(page));
        const title = doc.getTitle(); if (title) fresh.setTitle(title);
        const author = doc.getAuthor(); if (author) fresh.setAuthor(author);
        out = await fresh.save();
      }
      const blob = new Blob([out.buffer as ArrayBuffer], { type: "application/pdf" });
      setResult({ blob, name: `${sanitizeFilename(file.name, "document")}-${protect ? "protected" : "unlocked"}.pdf` });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not process this PDF.");
    } finally { setBusy(false); }
  }, [file, password, confirm, protect]);

  return (
    <div className="space-y-5">
      <Dropzone accept="application/pdf,.pdf"
        title={protect ? "Drop a PDF here to password-protect it" : "Drop a password-protected PDF here"}
        subtitle={protect ? "AES-256 encryption in your browser — the file and password are not uploaded." : "Remove a password you know, in your browser — the file and password are not uploaded."}
        buttonLabel={busy ? "Working..." : "Select PDF"} onFiles={handleFiles} compact={Boolean(file)} />
      {file && (
        <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#E11D48]">{protect ? <Lock className="h-5 w-5" /> : <LockOpen className="h-5 w-5" />}</span>
          <div className="min-w-0"><p className="text-sm font-semibold text-[#0F172A] truncate">{file.name}</p><p className="text-xs text-[#64748B]">{formatBytes(file.size)}</p></div>
        </div>
      )}
      {file && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="pdf-password">{protect ? "New password" : "Current password"}</label>
            <input id="pdf-password" type={show ? "text" : "password"} autoComplete={protect ? "new-password" : "current-password"} className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={protect ? "At least 4 characters" : "Password that opens this PDF"} />
          </div>
          {protect && (
            <div>
              <label className={labelClass} htmlFor="pdf-password-confirm">Repeat password</label>
              <input id="pdf-password-confirm" type={show ? "text" : "password"} autoComplete="new-password" className={inputClass} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Same password again" />
            </div>
          )}
          <label className="flex items-center gap-2 text-sm text-[#334155]">
            <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show password
          </label>
          <p className="text-xs text-[#64748B] sm:col-span-2">{protect ? "Keep this password safe and share it with the recipient through a different channel than the file. We cannot recover it for you." : "Only unlock PDFs you own or are authorised to open. If you do not know the password, ask the sender for it or for an unlocked copy."}</p>
        </div>
      )}
      {file && (
        <button type="button" onClick={run} disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}{protect ? "Protect PDF" : "Unlock PDF"}
        </button>
      )}
      {error && <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"><FileWarning className="h-4 w-4 shrink-0 mt-0.5" /><span>{error}</span></div>}
      {result && (
        <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-5 space-y-4">
          <div className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
            <p className="text-sm font-semibold text-[#047857]">Done — {result.name} • {formatBytes(result.blob.size)}. {protect ? "Open it once and confirm it asks for your password before sharing." : "Open it once to confirm it no longer asks for a password."}</p></div>
          <button type="button" onClick={() => downloadBlob(result.blob, result.name)} className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] cursor-pointer"><Download className="h-4 w-4" />Download PDF</button>
        </div>
      )}
      <p className="flex items-center gap-2 text-xs text-[#64748B]"><FileText className="h-4 w-4" /> Very large PDFs are limited by your device memory. Processing happens on this device.</p>
    </div>
  );
}
