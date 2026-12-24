"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Download,
  Printer,
  ImagePlus,
  X,
  RotateCcw,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { uid, sanitizeFilename } from "@/lib/format";

type CurrencyCode = "INR" | "USD" | "EUR" | "GBP" | "CAD" | "AUD";
type InvoiceStatus = "none" | "unpaid" | "paid" | "draft" | "overdue";

interface LineItem {
  id: string;
  description: string;
  hsn: string;
  qty: number;
  rate: number;
}

interface InvoiceState {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  currency: CurrencyCode;
  accentColor: string;
  status: InvoiceStatus;
  showHsn: boolean;
  logoDataUrl: string | null;
  signatureDataUrl: string | null;
  senderName: string;
  senderTaxId: string;
  senderAddress: string;
  senderEmail: string;
  senderPhone: string;
  clientName: string;
  clientTaxId: string;
  clientAddress: string;
  clientEmail: string;
  items: LineItem[];
  discountType: "percent" | "flat";
  discountValue: number;
  taxPercent: number;
  splitGst: boolean;
  notes: string;
  paymentTerms: string;
}

const ACCENT_THEMES = [
  { label: "Cobalt", hex: "#2563EB", light: "#EFF6FF", border: "#BFDBFE" },
  { label: "Indigo", hex: "#4F46E5", light: "#EEF2FF", border: "#C7D2FE" },
  { label: "Emerald", hex: "#059669", light: "#ECFDF5", border: "#A7F3D0" },
  { label: "Rose", hex: "#E11D48", light: "#FFF1F2", border: "#FECDD3" },
  { label: "Slate", hex: "#1E293B", light: "#F1F5F9", border: "#CBD5E1" },
];

const STATUS_META: Record<
  Exclude<InvoiceStatus, "none">,
  { label: string; bg: string; fg: string; border: string }
> = {
  paid: { label: "PAID", bg: "#ECFDF5", fg: "#047857", border: "#6EE7B7" },
  unpaid: { label: "UNPAID", bg: "#FEF3C7", fg: "#B45309", border: "#FCD34D" },
  draft: { label: "DRAFT", bg: "#F1F5F9", fg: "#475569", border: "#CBD5E1" },
  overdue: { label: "OVERDUE", bg: "#FEE2E2", fg: "#B91C1C", border: "#FCA5A5" },
};

const STORAGE_KEY = "ilovesmallpdf_invoice_draft_v1";

const CURRENCIES: Record<CurrencyCode, { symbol: string; label: string; locale: string }> = {
  INR: { symbol: "₹", label: "INR (₹)", locale: "en-IN" },
  USD: { symbol: "$", label: "USD ($)", locale: "en-US" },
  EUR: { symbol: "€", label: "EUR (€)", locale: "de-DE" },
  GBP: { symbol: "£", label: "GBP (£)", locale: "en-GB" },
  CAD: { symbol: "CA$", label: "CAD ($)", locale: "en-CA" },
  AUD: { symbol: "A$", label: "AUD ($)", locale: "en-AU" },
};

function getTodayIso(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function getDueIso(daysAhead = 14): string {
  const d = new Date(Date.now() + daysAhead * 86400000);
  return d.toISOString().slice(0, 10);
}

function createDefaultInvoice(useToday = false): InvoiceState {
  return {
    invoiceNumber: "INV-2026-001",
    issueDate: useToday ? getTodayIso() : "",
    dueDate: useToday ? getDueIso(14) : "",
    currency: "INR",
    accentColor: "#2563EB",
    status: "unpaid",
    showHsn: false,
    logoDataUrl: null,
    signatureDataUrl: null,
    senderName: "Your Business Name",
    senderTaxId: "",
    senderAddress: "123 Market Street, Bengaluru, KA 560001",
    senderEmail: "billing@yourcompany.com",
    senderPhone: "+91 98765 43210",
    clientName: "Client Company Pvt Ltd",
    clientTaxId: "",
    clientAddress: "456 Business Park, Mumbai, MH 400001",
    clientEmail: "accounts@client.com",
    items: [
      { id: "item_1", description: "UI/UX Design & Landing Page", hsn: "998314", qty: 1, rate: 15000 },
      { id: "item_2", description: "Frontend Development (Hours)", hsn: "998313", qty: 10, rate: 1200 },
    ],
    discountType: "percent",
    discountValue: 0,
    taxPercent: 18,
    splitGst: true,
    notes: "Thank you for your business!",
    paymentTerms: "Payment due within 14 days via bank transfer / UPI.",
  };
}

export function InvoiceGeneratorTool() {
  const [invoice, setInvoice] = useState<InvoiceState>(() => createDefaultInvoice(false));
  const [hydrated, setHydrated] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const previewRef = useRef<HTMLDivElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const sigInputRef = useRef<HTMLInputElement>(null);

  // Load saved draft from localStorage once on mount (or set today's default dates)
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const defaults = {
        issueDate: getTodayIso(),
        dueDate: getDueIso(14),
      };
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<InvoiceState>;
          if (parsed && Array.isArray(parsed.items)) {
            setInvoice((prev) => ({
              ...prev,
              ...defaults,
              ...parsed,
            }));
          } else {
            setInvoice((prev) => ({ ...prev, ...defaults }));
          }
        } else {
          setInvoice((prev) => ({ ...prev, ...defaults }));
        }
      } catch {
        setInvoice((prev) => ({ ...prev, ...defaults }));
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-save draft to localStorage
  useEffect(() => {
    if (!hydrated) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(invoice));
        setSavedNotice(true);
      } catch {
        // ignore quota error if logo is huge
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [invoice, hydrated]);

  const currencyMeta = CURRENCIES[invoice.currency];

  const formatMoney = (amount: number) => {
    const safe = Number.isFinite(amount) ? amount : 0;
    return `${currencyMeta.symbol}${safe.toLocaleString(currencyMeta.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const totals = useMemo(() => {
    const subtotal = invoice.items.reduce(
      (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.rate) || 0),
      0
    );
    const discountAmount =
      invoice.discountType === "percent"
        ? (subtotal * Math.max(0, Math.min(100, Number(invoice.discountValue) || 0))) / 100
        : Math.min(subtotal, Math.max(0, Number(invoice.discountValue) || 0));
    const taxable = Math.max(0, subtotal - discountAmount);
    const taxAmount = (taxable * Math.max(0, Number(invoice.taxPercent) || 0)) / 100;
    const grandTotal = taxable + taxAmount;
    return { subtotal, discountAmount, taxable, taxAmount, grandTotal };
  }, [invoice.items, invoice.discountType, invoice.discountValue, invoice.taxPercent]);

  const updateField = <K extends keyof InvoiceState>(key: K, value: InvoiceState[K]) => {
    setInvoice((prev) => ({ ...prev, [key]: value }));
  };

  const updateItem = (id: string, patch: Partial<LineItem>) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addItem = () => {
    setInvoice((prev) => ({
      ...prev,
      items: [...prev.items, { id: uid("row"), description: "", hsn: "", qty: 1, rate: 0 }],
    }));
  };

  const removeItem = (id: string) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter((i) => i.id !== id) : prev.items,
    }));
  };

  const moveItem = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= invoice.items.length) return;
    setInvoice((prev) => {
      const next = [...prev.items];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, items: next };
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updateField("logoDataUrl", String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const handleSigUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updateField("signatureDataUrl", String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const activeTheme =
    ACCENT_THEMES.find((t) => t.hex === invoice.accentColor) || ACCENT_THEMES[0];

  const handleClearDraft = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setInvoice(createDefaultInvoice(true));
    setSavedNotice(false);
  };

  const handleExportPdf = async () => {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);

      const node = previewRef.current;
      const canvas = await html2canvas(node, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#FFFFFF",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const imgW = pdfW;
      const imgH = (canvas.height * pdfW) / canvas.width;

      if (imgH <= pdfH) {
        pdf.addImage(imgData, "PNG", 0, 0, imgW, imgH);
      } else {
        // Multi-page slice if invoice has many line items
        let heightLeft = imgH;
        let position = 0;
        pdf.addImage(imgData, "PNG", 0, position, imgW, imgH);
        heightLeft -= pdfH;
        while (heightLeft > 0) {
          position = heightLeft - imgH;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgW, imgH);
          heightLeft -= pdfH;
        }
      }

      pdf.save(`${sanitizeFilename(invoice.invoiceNumber, "invoice")}.pdf`);
    } catch (err) {
      console.error("Invoice PDF export error:", err);
      alert("Could not export PDF directly. You can also use the Print button and Save as PDF.");
    } finally {
      setExporting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20";

  return (
    <div className="space-y-5">
      {/* Action Bar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div className="flex items-center gap-2 text-xs text-[#64748B]">
          {savedNotice ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-[#047857]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
              Draft auto-saved in browser
            </span>
          ) : (
            <span>Fill details below — auto-saves to localStorage</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleClearDraft}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#475569] hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear Draft
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print A4
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {exporting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            Download PDF
          </button>
        </div>
      </div>

      {/* Side-by-Side Form & Live A4 Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Form Editor */}
        <div className="no-print xl:col-span-6 space-y-5">
          {/* Logo & Invoice Meta */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-[#0F172A]">Invoice Branding &amp; Details</h2>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  className="hidden"
                  onChange={handleLogoUpload}
                />
                <input
                  ref={sigInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  className="hidden"
                  onChange={handleSigUpload}
                />
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] cursor-pointer"
                >
                  <ImagePlus className="h-3.5 w-3.5 text-[#2563EB]" />
                  {invoice.logoDataUrl ? "Change Logo" : "Logo"}
                </button>
                {invoice.logoDataUrl && (
                  <button
                    type="button"
                    onClick={() => updateField("logoDataUrl", null)}
                    className="rounded-lg border border-[#CBD5E1] bg-white p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                    aria-label="Remove logo"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => sigInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] cursor-pointer"
                >
                  <ImagePlus className="h-3.5 w-3.5 text-[#7C3AED]" />
                  {invoice.signatureDataUrl ? "Change Sign" : "Signature"}
                </button>
                {invoice.signatureDataUrl && (
                  <button
                    type="button"
                    onClick={() => updateField("signatureDataUrl", null)}
                    className="rounded-lg border border-[#CBD5E1] bg-white p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                    aria-label="Remove signature"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Theme Color + Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-[#475569] mr-1">Color:</span>
                {ACCENT_THEMES.map((t) => (
                  <button
                    key={t.hex}
                    type="button"
                    title={t.label}
                    onClick={() => updateField("accentColor", t.hex)}
                    className={`h-6 w-6 rounded-full border-2 cursor-pointer transition-transform ${
                      invoice.accentColor === t.hex ? "border-[#0F172A] scale-110" : "border-white shadow"
                    }`}
                    style={{ backgroundColor: t.hex }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-[#475569]">Status:</span>
                <select
                  value={invoice.status}
                  onChange={(e) => updateField("status", e.target.value as InvoiceStatus)}
                  className="rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-semibold text-[#0F172A]"
                >
                  <option value="none">Hidden</option>
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                  <option value="draft">Draft</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Invoice #
                </label>
                <input
                  type="text"
                  value={invoice.invoiceNumber}
                  onChange={(e) => updateField("invoiceNumber", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Currency
                </label>
                <select
                  value={invoice.currency}
                  onChange={(e) => updateField("currency", e.target.value as CurrencyCode)}
                  className={inputClass}
                >
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                    <option key={code} value={code}>
                      {CURRENCIES[code].label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Issue Date
                </label>
                <input
                  type="date"
                  value={invoice.issueDate}
                  onChange={(e) => updateField("issueDate", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  value={invoice.dueDate}
                  onChange={(e) => updateField("dueDate", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Sender & Client */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2.5">
              <h2 className="text-sm font-bold text-[#0F172A]">From (Your Business)</h2>
              <input
                type="text"
                placeholder="Business / Freelancer Name"
                value={invoice.senderName}
                onChange={(e) => updateField("senderName", e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="GSTIN / Tax ID (optional)"
                value={invoice.senderTaxId}
                onChange={(e) => updateField("senderTaxId", e.target.value)}
                className={inputClass}
              />
              <textarea
                rows={2}
                placeholder="Address"
                value={invoice.senderAddress}
                onChange={(e) => updateField("senderAddress", e.target.value)}
                className={inputClass}
              />
              <input
                type="email"
                placeholder="Email"
                value={invoice.senderEmail}
                onChange={(e) => updateField("senderEmail", e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Phone"
                value={invoice.senderPhone}
                onChange={(e) => updateField("senderPhone", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2.5">
              <h2 className="text-sm font-bold text-[#0F172A]">Bill To (Client)</h2>
              <input
                type="text"
                placeholder="Client Name / Company"
                value={invoice.clientName}
                onChange={(e) => updateField("clientName", e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Client GSTIN / Tax ID (optional)"
                value={invoice.clientTaxId}
                onChange={(e) => updateField("clientTaxId", e.target.value)}
                className={inputClass}
              />
              <textarea
                rows={2}
                placeholder="Client Address"
                value={invoice.clientAddress}
                onChange={(e) => updateField("clientAddress", e.target.value)}
                className={inputClass}
              />
              <input
                type="email"
                placeholder="Client Email"
                value={invoice.clientEmail}
                onChange={(e) => updateField("clientEmail", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Line Items */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#0F172A]">Line Items</h2>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={invoice.showHsn}
                    onChange={(e) => updateField("showHsn", e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#2563EB]"
                  />
                  HSN / SAC
                </label>
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Item
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              {invoice.items.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-3 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Item or service description"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, { description: e.target.value })}
                      className={inputClass}
                    />
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveItem(idx, -1)}
                        className="rounded-lg border border-[#E2E8F0] p-1.5 disabled:opacity-35 hover:bg-[#F8FAFC] cursor-pointer"
                        aria-label="Move item up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === invoice.items.length - 1}
                        onClick={() => moveItem(idx, 1)}
                        className="rounded-lg border border-[#E2E8F0] p-1.5 disabled:opacity-35 hover:bg-[#F8FAFC] cursor-pointer"
                        aria-label="Move item down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={invoice.items.length === 1}
                        onClick={() => removeItem(item.id)}
                        className="rounded-lg border border-[#E2E8F0] p-1.5 text-red-500 hover:bg-red-50 disabled:opacity-35 cursor-pointer"
                        aria-label="Delete item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className={`grid gap-2.5 items-center ${invoice.showHsn ? "grid-cols-4" : "grid-cols-3"}`}>
                    {invoice.showHsn && (
                      <div>
                        <label className="block text-[11px] text-[#64748B] mb-0.5">HSN/SAC</label>
                        <input
                          type="text"
                          value={item.hsn}
                          onChange={(e) => updateItem(item.id, { hsn: e.target.value })}
                          placeholder="998314"
                          className={inputClass}
                        />
                      </div>
                    )}
                    <div>
                      <label className="block text-[11px] text-[#64748B] mb-0.5">Qty</label>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.qty}
                        onChange={(e) => updateItem(item.id, { qty: Number(e.target.value) })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#64748B] mb-0.5">
                        Rate ({currencyMeta.symbol})
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.rate}
                        onChange={(e) => updateItem(item.id, { rate: Number(e.target.value) })}
                        className={inputClass}
                      />
                    </div>
                    <div className="text-right pt-4">
                      <span className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                        {formatMoney((item.qty || 0) * (item.rate || 0))}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discount & Tax / GST */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
            <h2 className="text-sm font-bold text-[#0F172A]">Discount &amp; Tax / GST</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Discount Type
                </label>
                <select
                  value={invoice.discountType}
                  onChange={(e) =>
                    updateField("discountType", e.target.value as "percent" | "flat")
                  }
                  className={inputClass}
                >
                  <option value="percent">Percent (%)</option>
                  <option value="flat">Flat ({currencyMeta.symbol})</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Discount Value
                </label>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={invoice.discountValue}
                  onChange={(e) => updateField("discountValue", Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Tax / GST (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="any"
                  value={invoice.taxPercent}
                  onChange={(e) => updateField("taxPercent", Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#334155] cursor-pointer">
              <input
                type="checkbox"
                checked={invoice.splitGst}
                onChange={(e) => updateField("splitGst", e.target.checked)}
                className="h-4 w-4 rounded accent-[#2563EB]"
              />
              Split GST evenly into CGST &amp; SGST (India)
            </label>
          </div>

          {/* Notes & Payment Terms */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Payment Terms / Bank or UPI Details
              </label>
              <textarea
                rows={2}
                value={invoice.paymentTerms}
                onChange={(e) => updateField("paymentTerms", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Notes
              </label>
              <textarea
                rows={2}
                value={invoice.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* RIGHT: Live A4 Invoice Preview (explicit hex colors for html2canvas safety!) */}
        <div className="xl:col-span-6">
          <div className="sticky top-20 overflow-x-auto thin-scroll rounded-2xl border border-[#CBD5E1] bg-[#E2E8F0]/50 p-3 sm:p-5 print:border-0 print:bg-white print:p-0">
            <div
              ref={previewRef}
              style={{
                backgroundColor: "#FFFFFF",
                color: "#0F172A",
                fontFamily: "Inter, Helvetica, Arial, sans-serif",
                boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)",
              }}
              className="mx-auto w-full max-w-[794px] min-h-[760px] p-6 sm:p-10 rounded-lg print:shadow-none print:rounded-none print:max-w-none print:min-h-[297mm]"
            >
              {/* Header */}
              <div
                style={{ borderBottom: `2.5px solid ${activeTheme.hex}`, paddingBottom: "20px" }}
                className="flex items-start justify-between gap-4"
              >
                <div className="space-y-2 max-w-[60%]">
                  {invoice.logoDataUrl && (
                    <img
                      src={invoice.logoDataUrl}
                      alt="Business logo"
                      style={{ maxHeight: "56px", maxWidth: "180px", objectFit: "contain" }}
                    />
                  )}
                  <h2
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "#0F172A",
                      margin: 0,
                    }}
                  >
                    {invoice.senderName || "Your Business Name"}
                  </h2>
                  {invoice.senderTaxId && (
                    <p style={{ fontSize: "11px", color: "#475569", margin: 0 }}>
                      Tax ID / GSTIN: {invoice.senderTaxId}
                    </p>
                  )}
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#475569",
                      whiteSpace: "pre-line",
                      margin: 0,
                    }}
                  >
                    {invoice.senderAddress}
                  </p>
                  <p style={{ fontSize: "11px", color: "#64748B", margin: 0 }}>
                    {[invoice.senderEmail, invoice.senderPhone].filter(Boolean).join(" • ")}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div
                    style={{
                      fontSize: "26px",
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                      color: activeTheme.hex,
                    }}
                  >
                    INVOICE
                  </div>
                  {invoice.status !== "none" && (
                    <div style={{ marginTop: "6px" }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "3px 10px",
                          borderRadius: "999px",
                          fontSize: "10px",
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          backgroundColor: STATUS_META[invoice.status].bg,
                          color: STATUS_META[invoice.status].fg,
                          border: `1px solid ${STATUS_META[invoice.status].border}`,
                        }}
                      >
                        {STATUS_META[invoice.status].label}
                      </span>
                    </div>
                  )}
                  <p
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#0F172A",
                      marginTop: "6px",
                    }}
                  >
                    #{invoice.invoiceNumber || "INV-001"}
                  </p>
                  <div
                    style={{
                      marginTop: "10px",
                      fontSize: "11px",
                      color: "#475569",
                      lineHeight: "1.6",
                    }}
                  >
                    <div>
                      <span style={{ color: "#64748B" }}>Issued: </span>
                      <strong style={{ color: "#0F172A" }}>{invoice.issueDate}</strong>
                    </div>
                    <div>
                      <span style={{ color: "#64748B" }}>Due: </span>
                      <strong style={{ color: "#0F172A" }}>{invoice.dueDate}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bill To */}
              <div style={{ marginTop: "24px", marginBottom: "24px" }}>
                <p
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#64748B",
                    marginBottom: "6px",
                  }}
                >
                  Bill To
                </p>
                <p style={{ fontSize: "15px", fontWeight: 700, color: "#0F172A", margin: 0 }}>
                  {invoice.clientName || "Client Name"}
                </p>
                {invoice.clientTaxId && (
                  <p style={{ fontSize: "11px", color: "#475569", marginTop: "2px" }}>
                    Tax ID / GSTIN: {invoice.clientTaxId}
                  </p>
                )}
                <p
                  style={{
                    fontSize: "12px",
                    color: "#475569",
                    whiteSpace: "pre-line",
                    marginTop: "4px",
                  }}
                >
                  {invoice.clientAddress}
                </p>
                {invoice.clientEmail && (
                  <p style={{ fontSize: "11px", color: "#64748B", marginTop: "2px" }}>
                    {invoice.clientEmail}
                  </p>
                )}
              </div>

              {/* Items Table */}
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginBottom: "24px",
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: "#F1F5F9" }}>
                    <th
                      style={{
                        textAlign: "left",
                        padding: "10px 12px",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#334155",
                        borderBottom: "1px solid #CBD5E1",
                      }}
                    >
                      Description
                    </th>
                    {invoice.showHsn && (
                      <th
                        style={{
                          textAlign: "left",
                          padding: "10px 8px",
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#334155",
                          borderBottom: "1px solid #CBD5E1",
                          width: "82px",
                        }}
                      >
                        HSN/SAC
                      </th>
                    )}
                    <th
                      style={{
                        textAlign: "right",
                        padding: "10px 12px",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#334155",
                        borderBottom: "1px solid #CBD5E1",
                        width: "72px",
                      }}
                    >
                      Qty
                    </th>
                    <th
                      style={{
                        textAlign: "right",
                        padding: "10px 12px",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#334155",
                        borderBottom: "1px solid #CBD5E1",
                        width: "110px",
                      }}
                    >
                      Rate
                    </th>
                    <th
                      style={{
                        textAlign: "right",
                        padding: "10px 12px",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#334155",
                        borderBottom: "1px solid #CBD5E1",
                        width: "120px",
                      }}
                    >
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item) => {
                    const rowAmt = (Number(item.qty) || 0) * (Number(item.rate) || 0);
                    return (
                      <tr key={item.id}>
                        <td
                          style={{
                            padding: "10px 12px",
                            fontSize: "12px",
                            color: "#0F172A",
                            borderBottom: "1px solid #E2E8F0",
                          }}
                        >
                          {item.description || "—"}
                        </td>
                        {invoice.showHsn && (
                          <td
                            style={{
                              padding: "10px 8px",
                              fontSize: "11px",
                              color: "#475569",
                              borderBottom: "1px solid #E2E8F0",
                            }}
                          >
                            {item.hsn || "—"}
                          </td>
                        )}
                        <td
                          style={{
                            padding: "10px 12px",
                            fontSize: "12px",
                            color: "#475569",
                            textAlign: "right",
                            borderBottom: "1px solid #E2E8F0",
                          }}
                        >
                          {item.qty}
                        </td>
                        <td
                          style={{
                            padding: "10px 12px",
                            fontSize: "12px",
                            color: "#475569",
                            textAlign: "right",
                            borderBottom: "1px solid #E2E8F0",
                          }}
                        >
                          {formatMoney(item.rate)}
                        </td>
                        <td
                          style={{
                            padding: "10px 12px",
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#0F172A",
                            textAlign: "right",
                            borderBottom: "1px solid #E2E8F0",
                          }}
                        >
                          {formatMoney(rowAmt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Totals Box */}
              <div className="flex justify-end">
                <div style={{ width: "280px", fontSize: "12px" }}>
                  <div
                    className="flex justify-between"
                    style={{ padding: "6px 0", color: "#475569" }}
                  >
                    <span>Subtotal</span>
                    <span style={{ color: "#0F172A", fontWeight: 500 }}>
                      {formatMoney(totals.subtotal)}
                    </span>
                  </div>

                  {totals.discountAmount > 0 && (
                    <div
                      className="flex justify-between"
                      style={{ padding: "6px 0", color: "#047857" }}
                    >
                      <span>
                        Discount
                        {invoice.discountType === "percent"
                          ? ` (${invoice.discountValue}%)`
                          : ""}
                      </span>
                      <span>-{formatMoney(totals.discountAmount)}</span>
                    </div>
                  )}

                  {invoice.taxPercent > 0 &&
                    (invoice.splitGst ? (
                      <>
                        <div
                          className="flex justify-between"
                          style={{ padding: "6px 0", color: "#475569" }}
                        >
                          <span>CGST ({(invoice.taxPercent / 2).toFixed(2).replace(/\.00$/, "")}%)</span>
                          <span style={{ color: "#0F172A" }}>
                            {formatMoney(totals.taxAmount / 2)}
                          </span>
                        </div>
                        <div
                          className="flex justify-between"
                          style={{ padding: "6px 0", color: "#475569" }}
                        >
                          <span>SGST ({(invoice.taxPercent / 2).toFixed(2).replace(/\.00$/, "")}%)</span>
                          <span style={{ color: "#0F172A" }}>
                            {formatMoney(totals.taxAmount / 2)}
                          </span>
                        </div>
                      </>
                    ) : (
                      <div
                        className="flex justify-between"
                        style={{ padding: "6px 0", color: "#475569" }}
                      >
                        <span>Tax / GST ({invoice.taxPercent}%)</span>
                        <span style={{ color: "#0F172A" }}>
                          {formatMoney(totals.taxAmount)}
                        </span>
                      </div>
                    ))}

                  <div
                    className="flex justify-between items-center"
                    style={{
                      marginTop: "8px",
                      padding: "12px 14px",
                      backgroundColor: activeTheme.light,
                      borderRadius: "8px",
                      border: `1px solid ${activeTheme.border}`,
                    }}
                  >
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#0F172A" }}>
                      Total Due
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: 800, color: activeTheme.hex }}>
                      {formatMoney(totals.grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer Notes & Signature */}
              {(invoice.paymentTerms || invoice.notes || invoice.signatureDataUrl) && (
                <div
                  style={{
                    marginTop: "36px",
                    paddingTop: "16px",
                    borderTop: "1px solid #E2E8F0",
                    fontSize: "11px",
                    color: "#475569",
                  }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
                >
                  <div className="sm:col-span-8 space-y-3">
                    {invoice.paymentTerms && (
                      <div>
                        <p
                          style={{
                            fontWeight: 700,
                            color: "#0F172A",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                            fontSize: "10px",
                            marginBottom: "4px",
                          }}
                        >
                          Payment Terms
                        </p>
                        <p style={{ whiteSpace: "pre-line", margin: 0 }}>
                          {invoice.paymentTerms}
                        </p>
                      </div>
                    )}
                    {invoice.notes && (
                      <div>
                        <p
                          style={{
                            fontWeight: 700,
                            color: "#0F172A",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                            fontSize: "10px",
                            marginBottom: "4px",
                          }}
                        >
                          Notes
                        </p>
                        <p style={{ whiteSpace: "pre-line", margin: 0 }}>{invoice.notes}</p>
                      </div>
                    )}
                  </div>

                  {invoice.signatureDataUrl && (
                    <div className="sm:col-span-4 text-right">
                      <img
                        src={invoice.signatureDataUrl}
                        alt="Authorized signature"
                        style={{
                          maxHeight: "52px",
                          maxWidth: "150px",
                          objectFit: "contain",
                          marginLeft: "auto",
                        }}
                      />
                      <div
                        style={{
                          marginTop: "6px",
                          borderTop: "1px solid #94A3B8",
                          paddingTop: "4px",
                          fontSize: "10px",
                          fontWeight: 600,
                          color: "#334155",
                        }}
                      >
                        Authorized Signatory
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

