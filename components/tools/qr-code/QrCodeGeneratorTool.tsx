"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import QRCode from "qrcode";
import {
  Link2,
  Wifi,
  Contact,
  IndianRupee,
  MessageCircle,
  Mail,
  Download,
  ImagePlus,
  X,
  Check,
  Copy,
} from "lucide-react";
import { downloadBlob, downloadDataUrl } from "@/lib/format";

type QrTab = "url" | "wifi" | "vcard" | "upi" | "whatsapp" | "email";
type ErrorLevel = "L" | "M" | "Q" | "H";

const COLOR_THEMES = [
  { id: "classic", label: "Classic", fg: "#0F172A", bg: "#FFFFFF" },
  { id: "cobalt", label: "Cobalt", fg: "#1D4ED8", bg: "#FFFFFF" },
  { id: "emerald", label: "Emerald", fg: "#047857", bg: "#FFFFFF" },
  { id: "violet", label: "Violet", fg: "#6D28D9", bg: "#FFFFFF" },
  { id: "rose", label: "Rose", fg: "#BE123C", bg: "#FFFFFF" },
  { id: "dark", label: "Dark Mode", fg: "#FFFFFF", bg: "#0F172A" },
];

function escapeWifi(val: string): string {
  return val.replace(/([\\;,:"])/g, "\\$1");
}

function escapeVCard(val: string): string {
  return val.replace(/\r?\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
}

export function QrCodeGeneratorTool({
  variant = "all",
}: {
  /** "upi" renders the dedicated shop payment page: UPI tab only, PAY WITH UPI frame. */
  variant?: "all" | "upi";
}) {
  const [tab, setTab] = useState<QrTab>(variant === "upi" ? "upi" : "url");

  // URL / Text
  const [urlText, setUrlText] = useState("https://ilovesmallpdf.in");

  // Wi-Fi
  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [wifiEncryption, setWifiEncryption] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [wifiHidden, setWifiHidden] = useState(false);

  // vCard
  const [vName, setVName] = useState("");
  const [vPhone, setVPhone] = useState("");
  const [vEmail, setVEmail] = useState("");
  const [vOrg, setVOrg] = useState("");

  // UPI
  const [upiId, setUpiId] = useState("");
  const [upiName, setUpiName] = useState("");
  const [upiAmount, setUpiAmount] = useState("");
  const [upiNote, setUpiNote] = useState("");

  // WhatsApp
  const [waPhone, setWaPhone] = useState("");
  const [waMsg, setWaMsg] = useState("Hello! I have a question.");

  // Email
  const [mailTo, setMailTo] = useState("");
  const [mailSubject, setMailSubject] = useState("");
  const [mailBody, setMailBody] = useState("");

  // Style
  const [fgColor, setFgColor] = useState("#0F172A");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [errorLevel, setErrorLevel] = useState<ErrorLevel>("M");
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [frameLabel, setFrameLabel] = useState(variant === "upi" ? "PAY WITH UPI" : "");
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const payload = useMemo(() => {
    if (tab === "url") return urlText.trim() || "https://ilovesmallpdf.in";
    if (tab === "wifi") {
      const ssid = escapeWifi(wifiSsid.trim() || "MyWiFi");
      const pass = wifiEncryption === "nopass" ? "" : escapeWifi(wifiPassword);
      return `WIFI:T:${wifiEncryption};S:${ssid};P:${pass};H:${wifiHidden ? "true" : "false"};;`;
    }
    if (tab === "vcard") {
      const lines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${escapeVCard(vName.trim() || "Contact Name")}`,
      ];
      if (vOrg.trim()) lines.push(`ORG:${escapeVCard(vOrg.trim())}`);
      if (vPhone.trim()) lines.push(`TEL;TYPE=CELL:${vPhone.trim()}`);
      if (vEmail.trim()) lines.push(`EMAIL:${vEmail.trim()}`);
      lines.push("END:VCARD");
      return lines.join("\n");
    }
    if (tab === "whatsapp") {
      const cleanPhone = waPhone.replace(/[^0-9]/g, "") || "919876543210";
      const text = waMsg.trim() ? `?text=${encodeURIComponent(waMsg.trim())}` : "";
      return `https://wa.me/${cleanPhone}${text}`;
    }
    if (tab === "email") {
      const params = new URLSearchParams();
      if (mailSubject.trim()) params.set("subject", mailSubject.trim());
      if (mailBody.trim()) params.set("body", mailBody.trim());
      const q = params.toString();
      return `mailto:${mailTo.trim() || "hello@example.com"}${q ? `?${q}` : ""}`;
    }
    // UPI
    const params = new URLSearchParams();
    params.set("pa", upiId.trim() || "merchant@upi");
    if (upiName.trim()) params.set("pn", upiName.trim());
    if (upiAmount.trim() && !Number.isNaN(Number(upiAmount))) {
      params.set("am", Number(upiAmount).toFixed(2));
    }
    params.set("cu", "INR");
    if (upiNote.trim()) params.set("tn", upiNote.trim());
    return `upi://pay?${params.toString()}`;
  }, [
    tab,
    urlText,
    wifiSsid,
    wifiPassword,
    wifiEncryption,
    wifiHidden,
    vName,
    vPhone,
    vEmail,
    vOrg,
    upiId,
    upiName,
    upiAmount,
    upiNote,
    waPhone,
    waMsg,
    mailTo,
    mailSubject,
    mailBody,
  ]);

  const renderToCanvas = async (canvas: HTMLCanvasElement, qrSize: number, value: string) => {
    const label = frameLabel.trim();
    const bannerH = label ? Math.round(qrSize * 0.16) : 0;
    const pad = label ? Math.round(qrSize * 0.04) : 0;
    canvas.width = qrSize + pad * 2;
    canvas.height = qrSize + pad * 2 + bannerH;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background frame
    ctx.fillStyle = label ? fgColor : bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Inner QR offscreen canvas
    const innerCanvas = document.createElement("canvas");
    await QRCode.toCanvas(innerCanvas, value, {
      width: qrSize,
      margin: 2,
      errorCorrectionLevel: errorLevel,
      color: { dark: fgColor, light: bgColor },
    });

    if (logoDataUrl) {
      const innerCtx = innerCanvas.getContext("2d");
      if (innerCtx) {
        const img = new Image();
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("Logo load error"));
          img.src = logoDataUrl;
        });
        const logoSize = Math.round(qrSize * 0.22);
        const lPad = Math.round(qrSize * 0.025);
        const lx = Math.round((qrSize - logoSize) / 2);
        const ly = Math.round((qrSize - logoSize) / 2);
        innerCtx.fillStyle = bgColor;
        innerCtx.beginPath();
        innerCtx.roundRect(lx - lPad, ly - lPad, logoSize + lPad * 2, logoSize + lPad * 2, Math.round(logoSize * 0.16));
        innerCtx.fill();
        innerCtx.drawImage(img, lx, ly, logoSize, logoSize);
      }
    }

    if (label) {
      ctx.save();
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(pad, pad, qrSize, qrSize, Math.round(qrSize * 0.04));
      ctx.clip();
      ctx.drawImage(innerCanvas, pad, pad);
      ctx.restore();

      ctx.fillStyle = bgColor;
      ctx.font = `800 ${Math.round(qrSize * 0.08)}px Inter, Helvetica, Arial, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label.toUpperCase().slice(0, 22), canvas.width / 2, pad + qrSize + bannerH / 2);
    } else {
      ctx.drawImage(innerCanvas, 0, 0);
    }
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    renderToCanvas(canvasRef.current, 300, payload).catch((err) =>
      console.error("QR render error:", err)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payload, fgColor, bgColor, errorLevel, logoDataUrl, frameLabel]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setLogoDataUrl(String(reader.result || ""));
      setErrorLevel("H");
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadPng = async () => {
    const hiResCanvas = document.createElement("canvas");
    await renderToCanvas(hiResCanvas, 1024, payload);
    downloadDataUrl(hiResCanvas.toDataURL("image/png"), `ilovesmallpdf-qr-${tab}.png`);
  };

  const handleDownloadSvg = async () => {
    let svgString = await QRCode.toString(payload, {
      type: "svg",
      width: 512,
      margin: 2,
      errorCorrectionLevel: errorLevel,
      color: { dark: fgColor, light: bgColor },
    });

    if (logoDataUrl) {
      const viewBoxMatch = svgString.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
      const vbSize = viewBoxMatch ? parseFloat(viewBoxMatch[1]) : 41;
      const logoSize = vbSize * 0.22;
      const pad = vbSize * 0.025;
      const x = (vbSize - logoSize) / 2;
      const y = (vbSize - logoSize) / 2;
      const overlay = `<rect x="${x - pad}" y="${y - pad}" width="${
        logoSize + pad * 2
      }" height="${logoSize + pad * 2}" rx="${logoSize * 0.14}" fill="${bgColor}"/><image href="${logoDataUrl}" x="${x}" y="${y}" width="${logoSize}" height="${logoSize}" preserveAspectRatio="xMidYMid meet"/>`;
      svgString = svgString.replace("</svg>", `${overlay}</svg>`);
    }

    const label = frameLabel.trim();
    if (label) {
      const safeLabel = label
        .toUpperCase()
        .slice(0, 22)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      const innerSvg = svgString.replace(
        /<svg[^>]*>/,
        `<svg x="20" y="20" width="512" height="512" `
      );
      svgString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 552 632" width="552" height="632"><rect width="552" height="632" rx="28" fill="${fgColor}"/><rect x="20" y="20" width="512" height="512" rx="18" fill="${bgColor}"/>${innerSvg}<text x="276" y="586" text-anchor="middle" dominant-baseline="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="800" font-size="38" fill="${bgColor}">${safeLabel}</text></svg>`;
    }

    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    downloadBlob(blob, `ilovesmallpdf-qr-${tab}.svg`);
  };

  const handleCopyPayload = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      <div className="lg:col-span-7 space-y-6">
        {/* 6 Tabs (hidden on the dedicated UPI page) */}
        {variant === "all" && (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-1.5">
          {(
            [
              { id: "url", label: "URL", icon: Link2 },
              { id: "upi", label: "UPI", icon: IndianRupee },
              { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
              { id: "wifi", label: "Wi-Fi", icon: Wifi },
              { id: "vcard", label: "vCard", icon: Contact },
              { id: "email", label: "Email", icon: Mail },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-white text-[#2563EB] shadow-sm"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
        )}

        {/* Inputs */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
          {tab === "url" && (
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                Website URL or Plain Text
              </label>
              <textarea
                rows={3}
                value={urlText}
                onChange={(e) => setUrlText(e.target.value)}
                placeholder="https://example.com or any text"
                className={inputClass}
              />
            </div>
          )}

          {tab === "whatsapp" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Phone Number (with country code, no +)
                </label>
                <input
                  type="tel"
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  placeholder="919876543210"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Pre-filled Message (optional)
                </label>
                <textarea
                  rows={2}
                  value={waMsg}
                  onChange={(e) => setWaMsg(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {tab === "email" && (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Recipient Email
                </label>
                <input
                  type="email"
                  value={mailTo}
                  onChange={(e) => setMailTo(e.target.value)}
                  placeholder="sales@company.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={mailSubject}
                  onChange={(e) => setMailSubject(e.target.value)}
                  placeholder="Inquiry from QR code"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Message Body
                </label>
                <textarea
                  rows={2}
                  value={mailBody}
                  onChange={(e) => setMailBody(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {tab === "wifi" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Network Name (SSID)
                </label>
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  placeholder="MyHomeWiFi"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                    Encryption
                  </label>
                  <select
                    value={wifiEncryption}
                    onChange={(e) =>
                      setWifiEncryption(e.target.value as "WPA" | "WEP" | "nopass")
                    }
                    className={inputClass}
                  >
                    <option value="WPA">WPA / WPA2 / WPA3</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">No Password (Open)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                    Password
                  </label>
                  <input
                    type="text"
                    disabled={wifiEncryption === "nopass"}
                    value={wifiPassword}
                    onChange={(e) => setWifiPassword(e.target.value)}
                    placeholder="Network password"
                    className={`${inputClass} disabled:opacity-50`}
                  />
                </div>
              </div>
              <label className="inline-flex items-center gap-2 text-sm text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  checked={wifiHidden}
                  onChange={(e) => setWifiHidden(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#2563EB]"
                />
                Hidden network
              </label>
            </div>
          )}

          {tab === "vcard" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={vName}
                  onChange={(e) => setVName(e.target.value)}
                  placeholder="Priya Verma"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Organization
                </label>
                <input
                  type="text"
                  value={vOrg}
                  onChange={(e) => setVOrg(e.target.value)}
                  placeholder="Acme Studio"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={vPhone}
                  onChange={(e) => setVPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={vEmail}
                  onChange={(e) => setVEmail(e.target.value)}
                  placeholder="priya@example.com"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {tab === "upi" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  UPI ID (VPA)
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="name@okhdfcbank"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Payee Name
                </label>
                <input
                  type="text"
                  value={upiName}
                  onChange={(e) => setUpiName(e.target.value)}
                  placeholder="Your Shop or Name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Amount in INR (optional)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={upiAmount}
                  onChange={(e) => setUpiAmount(e.target.value)}
                  placeholder="Leave blank for open amount"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  Transaction Note (optional)
                </label>
                <input
                  type="text"
                  value={upiNote}
                  onChange={(e) => setUpiNote(e.target.value)}
                  placeholder="Invoice #102"
                  className={inputClass}
                />
              </div>
            </div>
          )}
        </div>

        {/* Customization */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-4">
          <h2 className="text-sm font-bold text-[#0F172A]">Brand Themes, Frame &amp; Logo</h2>

          <div className="flex flex-wrap gap-2">
            {COLOR_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setFgColor(t.fg);
                  setBgColor(t.bg);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#334155] hover:border-[#2563EB] cursor-pointer"
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-[#CBD5E1]"
                  style={{ backgroundColor: t.id === "dark" ? t.bg : t.fg }}
                />
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                Foreground
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="h-9 w-11 rounded-lg border border-[#CBD5E1] cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] px-2 py-2 text-xs font-mono uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                Background
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-9 w-11 rounded-lg border border-[#CBD5E1] cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] px-2 py-2 text-xs font-mono uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                Error Correction
              </label>
              <select
                value={errorLevel}
                onChange={(e) => setErrorLevel(e.target.value as ErrorLevel)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-2 text-xs font-medium text-[#0F172A]"
              >
                <option value="L">L — Low (7%)</option>
                <option value="M">M — Medium (15%)</option>
                <option value="Q">Q — Quartile (25%)</option>
                <option value="H">H — High (30%)</option>
              </select>
            </div>
          </div>

          {/* Bottom Frame Label */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#475569]">
              Bottom Frame Label (PNG Export)
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                maxLength={22}
                value={frameLabel}
                onChange={(e) => setFrameLabel(e.target.value)}
                placeholder="e.g. SCAN ME or PAY WITH UPI"
                className="flex-1 min-w-[180px] rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs"
              />
              {["SCAN ME", "PAY WITH UPI", "JOIN WI-FI", ""].map((preset) => (
                <button
                  key={preset || "none"}
                  type="button"
                  onClick={() => setFrameLabel(preset)}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-semibold text-[#475569] hover:border-[#2563EB] cursor-pointer"
                >
                  {preset || "No Frame"}
                </button>
              ))}
            </div>
          </div>

          {/* Logo */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <input
              ref={logoInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              className="hidden"
              onChange={handleLogoUpload}
            />
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 cursor-pointer"
            >
              <ImagePlus className="h-4 w-4 text-[#2563EB]" />
              {logoDataUrl ? "Change Center Logo" : "Upload Center Logo"}
            </button>
            {logoDataUrl && (
              <button
                type="button"
                onClick={() => setLogoDataUrl(null)}
                className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                Remove Logo
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live Preview */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 flex flex-col items-center text-center space-y-5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 text-xs font-semibold text-[#047857]">
            Static • Never Expires
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-md">
            <canvas
              ref={canvasRef}
              className="block max-w-full h-auto rounded-xl"
              aria-label="Live QR code preview"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/20 hover:from-[#1D4ED8] hover:to-[#4338CA] transition-all cursor-pointer"
            >
              <Download className="h-4 w-4" />
              PNG (1024px)
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              SVG Vector
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyPayload}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#2563EB] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#10B981]" />
                Encoded text copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy encoded QR string
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
