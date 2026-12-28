import Link from "next/link";
import { FileText, ShieldCheck } from "lucide-react";
import { TOOLS } from "@/lib/tools";

export function Footer() {
  const year = 2026;

  return (
    <footer className="no-print border-t border-[#E2E8F0] bg-white mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 font-extrabold text-[#0F172A]">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#4F46E5] text-white shadow-sm">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg">
                iLove<span className="text-[#2563EB]">SmallPDF</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#475569]">
              {TOOLS.length} free browser-based utilities for editing PDFs, compressing videos,
              removing backgrounds with AI, resizing exam photos, generating QR codes, and
              building GST invoices.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#047857]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
              Browser-based • Free to use
            </div>
          </div>

          {/* All Tools */}
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] mb-3">All {TOOLS.length} Tools</h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              {TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link href={tool.href} className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                    {tool.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick SEO Shortcuts */}
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] mb-3">Popular Workflows</h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <Link href="/pdf-editor" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Edit Text in PDF (Close Font Match)
                </Link>
              </li>
              <li>
                <Link href="/video-compressor" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Compress Video for WhatsApp
                </Link>
              </li>
              <li>
                <Link href="/merge-pdf" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Merge PDF Online
                </Link>
              </li>
              <li>
                <Link href="/compress-pdf" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Compress PDF Size
                </Link>
              </li>
              <li>
                <Link href="/images-to-pdf" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Images to PDF Converter
                </Link>
              </li>
              <li>
                <Link
                  href="/exam-photo-signature-resizer"
                  className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors"
                >
                  SSC / UPSC Exam Photo Resizer
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] mb-3">Trust &amp; Legal</h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <Link href="/about" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/guides" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex min-h-8 items-center hover:text-[#2563EB] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-3 border-t border-[#E2E8F0] pt-6 text-xs leading-relaxed text-[#64748B]">
          <p className="rounded-xl bg-[#F8FAFC] p-3">
            <strong className="text-[#334155]">Independent website:</strong> iLoveSmallPDF
            (ilovesmallpdf.in) is not affiliated with, sponsored by, or endorsed by iLovePDF
            or Smallpdf. Those names belong to their respective owners.
          </p>
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <p>© {year} iLoveSmallPDF (ilovesmallpdf.in). All rights reserved.</p>
            <p>Tools are designed to process files in your browser.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
