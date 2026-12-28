import Link from "next/link";
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Lock,
  Layers,
  Globe,
} from "lucide-react";
import { TOOLS, CATEGORY_STYLES, type ToolFaq } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolIcon } from "@/components/layout/ToolIcon";
import { PrivacyBadge } from "@/components/layout/PrivacyBadge";
import { AdSlot } from "@/components/layout/AdSlot";
import { HomeFaqJsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/SeoContent";

export const metadata = buildPageMetadata({
  title: "iLoveSmallPDF — Free Online PDF & File Tools, No Upload",
  description:
    "iLoveSmallPDF is a free online PDF tools website at ilovesmallpdf.in: merge, compress, edit and convert PDFs in your browser — no upload, no sign-up.",
  path: "/",
  keywords: [
    "ilovesmallpdf",
    "edit text in pdf",
    "video compressor no upload",
    "free pdf editor online",
    "merge split compress pdf",
    "ai background remover free",
    "ssc photo resizer 20kb 50kb",
    "free gst invoice generator",
    "upi qr code generator",
  ],
});

const HOME_FAQS: ToolFaq[] = [
  {
    question: "What is iLoveSmallPDF?",
    answer:
      "iLoveSmallPDF is a free online PDF and file tools website at ilovesmallpdf.in. It lets you merge, compress, edit, split, rotate, sign and convert PDFs, compress videos and images, resize exam photos and signatures to exact KB limits, remove image backgrounds, generate QR codes and create GST invoices — directly in your browser, without uploading your files or creating an account.",
  },
  {
    question: "Is iLoveSmallPDF free?",
    answer:
      "Yes. The tools on ilovesmallpdf.in are free to use with no account and no watermark added to exports. Practical file-size limits depend on your device and browser memory.",
  },
  {
    question: "Is iLoveSmallPDF affiliated with iLovePDF or Smallpdf?",
    answer:
      "No. iLoveSmallPDF is an independent website operated at ilovesmallpdf.in. It is not affiliated with, sponsored by, or endorsed by iLovePDF or Smallpdf; those names belong to their respective owners.",
  },
  {
    question: "Can I edit existing text in a PDF with a close font match?",
    answer:
      "The PDF Editor detects text blocks and tries to match font family, weight, italic style, size, and colour. Custom embedded fonts may fall back to the closest available family, so check spacing in the exported file.",
  },
  {
    question: "Are my files uploaded to your server?",
    answer:
      "The tools are designed to process files in your browser rather than uploading them to our server. Normal page resources must load, and the background remover may download AI model files on first use; see the Privacy Policy for details.",
  },
  {
    question: "How fast is the client-side Video Compressor?",
    answer:
      "There is no upload queue, although encoding still takes time on your device. Compression uses the browser MediaRecorder engine where supported, with presets for WhatsApp (480p), Balanced (720p), HD (1080p), and optional clip trimming.",
  },
  {
    question: "Are there any watermarks, logins, or hidden paywalls?",
    answer:
      "No account is required and exports do not add a watermark. Practical file-size limits depend on your device and browser.",
  },
  {
    question: "Does iLoveSmallPDF work on Android, iPhone, Mac, and Windows?",
    answer:
      "The site is responsive and includes a mobile bottom tools bar. Very large files and video encoding still work best on devices with enough memory.",
  },
];

const QUICK_POPULAR = [
  { label: "Edit PDF Text", href: "/pdf-editor" },
  { label: "Compress Video", href: "/video-compressor" },
  { label: "Merge PDF", href: "/merge-pdf" },
  { label: "Compress PDF", href: "/compress-pdf" },
  { label: "SSC Photo 50KB", href: "/exam-photo-signature-resizer" },
  { label: "UPI QR Code", href: "/qr-code-generator" },
  { label: "GST Invoice", href: "/invoice-generator" },
];

export default function HomePage() {
  return (
    <>
      <HomeFaqJsonLd faqs={HOME_FAQS} />

      {/* Vibrant Hero Section */}
      <section className="hero-mesh relative overflow-hidden border-b border-[#E2E8F0]">
        <div className="bg-grid-dots pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16 sm:pb-16 text-center">
          <div className="flex justify-center mb-5">
            <PrivacyBadge text="No login • Browser-based file processing" />
          </div>

          <h1 className="mx-auto max-w-4xl text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-[#0F172A]">
            iLoveSmallPDF: Free{" "}
            <span className="bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#7C3AED] bg-clip-text text-transparent">
              PDF, Video, Image &amp; Invoice
            </span>{" "}
            Tools — Privately
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-[#475569]">
            <strong className="font-semibold text-[#0F172A]">iLoveSmallPDF</strong> is a free
            online PDF and file tools website at ilovesmallpdf.in that lets you merge,
            compress, edit and convert PDFs, compress videos and images, resize exam photos
            to exact KB limits, generate QR codes and create GST invoices — directly in
            your browser, without uploading your files or creating an account.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#475569]">
            Edit existing text inside PDFs with a close font match, compress MP4, MOV, or WebM videos where your browser supports the codec for
            WhatsApp, remove photo backgrounds with local AI, resize exam photos under 20KB/50KB,
            generate static QR codes, and export GST invoices — in your browser.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="#tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#2563EB]/25 hover:from-[#1D4ED8] hover:to-[#4338CA] transition-all"
            >
              Explore All {TOOLS.length} Free Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pdf-editor"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] shadow-sm hover:border-[#2563EB]/50 hover:text-[#2563EB] transition-colors"
            >
              Try PDF Text Editor
            </Link>
          </div>

          {/* Quick Jump SEO Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold text-[#64748B] mr-1">Popular:</span>
            {QUICK_POPULAR.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-[#E2E8F0] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#334155] shadow-sm shadow-slate-200/40 hover:border-[#2563EB]/60 hover:bg-[#EFF6FF] hover:text-[#2563EB] transition-all"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Visual Highlight Showcase Cards */}
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 lg:grid-cols-4 text-left">
            <Link
              href="/pdf-editor"
              className="group rounded-2xl border border-[#FECDD3] bg-white/95 p-4 shadow-md shadow-rose-100/60 hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-[#E11D48]">
                <span>PDF TEXT EDITOR</span>
                <span className="rounded-full bg-[#FFF1F2] px-2 py-0.5">Popular</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                Edit Existing Text
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Close font match, bold/italic, ink &amp; bg color + Find &amp; Replace
              </p>
            </Link>
            <Link
              href="/video-compressor"
              className="group rounded-2xl border border-[#A5F3FC] bg-white/95 p-4 shadow-md shadow-cyan-100/60 hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-[#0891B2]">
                <span>VIDEO COMPRESSOR</span>
                <span className="rounded-full bg-[#ECFEFF] px-2 py-0.5">New</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#0F172A] group-hover:text-[#0891B2]">
                Shrink MP4, MOV &amp; WebM
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                WhatsApp 480p, 720p, audio kept, clip trim
              </p>
            </Link>
            <Link
              href="/exam-photo-signature-resizer"
              className="group rounded-2xl border border-[#DDD6FE] bg-white/95 p-4 shadow-md shadow-violet-100/60 hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-[#7C3AED]">
                <span>EXAM RESIZER</span>
                <span className="rounded-full bg-[#F5F3FF] px-2 py-0.5">DOP</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#0F172A] group-hover:text-[#7C3AED]">
                Target 20KB / 50KB
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                SSC/UPSC presets + Name &amp; Date stamp + Batch ZIP
              </p>
            </Link>
            <Link
              href="/invoice-generator"
              className="group rounded-2xl border border-[#FDE68A] bg-white/95 p-4 shadow-md shadow-amber-100/60 hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-[#D97706]">
                <span>GST INVOICES</span>
                <span className="rounded-full bg-[#FFFBEB] px-2 py-0.5">PDF</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#0F172A] group-hover:text-[#D97706]">
                Brand &amp; Export A4
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                HSN/SAC, CGST/SGST, logo, signature &amp; 5 themes
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* All Tools Grid */}
      <section id="tools" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-7">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
              Choose a Tool &amp; Start Immediately
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#475569]">
              Browser-based utilities built for students, creators, and businesses.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
            <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
            Desktop &amp; mobile ready
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {TOOLS.map((tool) => {
            const style = CATEGORY_STYLES[tool.category];
            return (
              <Link
                key={tool.id}
                href={tool.href}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm shadow-slate-200/50 ${style.hoverBorder} hover:shadow-xl hover:shadow-slate-200/70 hover:-translate-y-1 transition-all`}
              >
                <div className={`h-1 w-full bg-gradient-to-r ${style.accentBar}`} />
                <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${style.gradient} text-white shadow-md`}
                      >
                        <ToolIcon icon={tool.icon} className="h-6 w-6" />
                      </span>
                      <div className="flex flex-col items-end gap-1">
                        {tool.badge && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                              tool.badge === "New"
                                ? "bg-[#ECFEFF] text-[#0E7490] border border-[#A5F3FC]"
                                : tool.badge === "AI"
                                ? "bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]"
                                : "bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]"
                            }`}
                          >
                            {tool.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-3 text-sm sm:mt-4 sm:text-lg font-bold tracking-tight text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 hidden text-sm leading-relaxed text-[#475569] sm:block">
                      {tool.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between pt-3.5 border-t border-[#F1F5F9]">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${style.pillBg} ${style.pillText}`}
                    >
                      {tool.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                      Open
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Horizontal AdSlot below tool grid */}
        <div className="mt-10">
          <AdSlot format="horizontal" />
        </div>
      </section>

      {/* Why iLoveSmallPDF Trust Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-sm shadow-slate-200/40">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
              Why use iLoveSmallPDF
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475569]">
              Built for students, creators, professionals, and small businesses who prefer
              document tools that run on their own device.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-br from-[#EFF6FF] to-white p-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#4F46E5] text-white shadow-md shadow-[#2563EB]/20">
                <Zap className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">Local processing, no upload queue</h3>
              <p className="mt-1.5 hidden text-sm leading-relaxed text-[#475569] sm:block">
                No file-upload queue for the tools. Processing speed depends on your device,
                browser, and file size.
              </p>
            </div>

            <div className="rounded-2xl border border-[#A7F3D0] bg-gradient-to-br from-[#ECFDF5] to-white p-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] text-white shadow-md shadow-[#10B981]/20">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                Files stay on your device
              </h3>
              <p className="mt-1.5 hidden text-sm leading-relaxed text-[#475569] sm:block">
                Designed for sensitive documents and photos. See the Privacy Policy for normal
                website requests, AI model downloads, storage, and future advertising.
              </p>
            </div>

            <div className="rounded-2xl border border-[#FDE68A] bg-gradient-to-br from-[#FFFBEB] to-white p-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-md shadow-[#F59E0B]/20">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                Free to use, no watermarks added
              </h3>
              <p className="mt-1.5 hidden text-sm leading-relaxed text-[#475569] sm:block">
                No account is required and exports do not add a watermark. Device memory sets
                the practical limit for very large files.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-left sm:grid-cols-3">
            <div>
              <h3 className="flex items-center gap-2 font-bold text-[#0F172A]"><Lock className="h-4 w-4 text-[#10B981]" /> Privacy design</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">Tools are designed to process files in your browser. Model downloads and future advertising are disclosed in the Privacy Policy.</p>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-bold text-[#0F172A]"><Layers className="h-4 w-4 text-[#2563EB]" /> {TOOLS.length} focused tools</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">PDF editing and organisation, video compression, image and exam resizing, QR codes, background removal, and GST invoices.</p>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-bold text-[#0F172A]"><Globe className="h-4 w-4 text-[#7C3AED]" /> Honest limits</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">Each tool page explains format support, device-memory limits, and checks to make before submitting a file.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Quick-Access Directory for all Primary & Alias Routes */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm shadow-slate-200/40">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
            Complete Directory of Free Browser Utilities
          </h2>
          <p className="mt-1.5 text-sm text-[#475569]">
            Jump straight to the exact PDF, video, image, QR, or invoice workflow you need —
            with browser-based processing.
          </p>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#E11D48] mb-2">
                PDF Editing &amp; Conversion
              </h3>
              <ul className="space-y-1.5 text-[#475569]">
                <li><Link href="/pdf-editor" className="hover:text-[#2563EB]">Edit Existing Text in PDF (Close Font Match)</Link></li>
                <li><Link href="/merge-pdf" className="hover:text-[#2563EB]">Merge Multiple PDFs Online</Link></li>
                <li><Link href="/split-pdf" className="hover:text-[#2563EB]">Split PDF Pages &amp; Export ZIP</Link></li>
                <li><Link href="/compress-pdf" className="hover:text-[#2563EB]">Compress PDF File Size</Link></li>
                <li><Link href="/images-to-pdf" className="hover:text-[#2563EB]">Convert JPG/PNG/WebP to PDF</Link></li>
                <li><Link href="/pdf-to-jpg" className="hover:text-[#2563EB]">Convert PDF Pages to JPG/PNG</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0891B2] mb-2">
                Video Compression
              </h3>
              <ul className="space-y-1.5 text-[#475569]">
                <li><Link href="/video-compressor" className="hover:text-[#2563EB]">Compress MP4 / MOV / WebM Free</Link></li>
                <li><Link href="/video-compressor" className="hover:text-[#2563EB]">Shrink Video for WhatsApp (480p)</Link></li>
                <li><Link href="/video-compressor" className="hover:text-[#2563EB]">Trim &amp; Mute Video Locally</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] mb-2">
                Image &amp; AI Tools
              </h3>
              <ul className="space-y-1.5 text-[#475569]">
                <li><Link href="/background-remover" className="hover:text-[#2563EB]">AI Background Remover (Browser-Based)</Link></li>
                <li><Link href="/image-optimizer" className="hover:text-[#2563EB]">Batch Image Optimizer &amp; WebP ZIP</Link></li>
                <li><Link href="/exam-photo-signature-resizer" className="hover:text-[#2563EB]">SSC / UPSC Exam Photo 20KB &amp; 50KB</Link></li>
                <li><Link href="/exam-photo-signature-resizer" className="hover:text-[#2563EB]">Photo Name &amp; Date (DOP) Stamp</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#D97706] mb-2">
                Business &amp; Billing
              </h3>
              <ul className="space-y-1.5 text-[#475569]">
                <li><Link href="/invoice-generator" className="hover:text-[#2563EB]">Free GST Invoice Generator (A4 PDF)</Link></li>
                <li><Link href="/qr-code-generator" className="hover:text-[#2563EB]">Static UPI &amp; WhatsApp QR Generator</Link></li>
                <li><Link href="/qr-code-generator" className="hover:text-[#2563EB]">Wi-Fi &amp; vCard QR Code (PNG / SVG)</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">Guides before you upload</h2>
          <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#475569]">
            Check exam-photo rules, PDF size limits, GST invoice details, WhatsApp video
            settings, and UPI QR safety in our dated, practical guides.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              ["SSC photo & signature", "/guides/ssc-photo-signature-size"],
              ["Compress PDF for upload", "/guides/compress-pdf-for-upload"],
              ["GST invoice basics", "/guides/gst-invoice-basics"],
              ["UPI QR safety", "/guides/upi-qr-safety"],
              ["All guides", "/guides"],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1D4ED8] shadow-sm hover:underline">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Homepage FAQ */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FaqSection faqs={HOME_FAQS} />
      </div>
    </>
  );
}
