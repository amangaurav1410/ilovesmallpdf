import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service — iLoveSmallPDF",
  description:
    "Review the terms and conditions for using iLoveSmallPDF free browser-based PDF, image, QR code, and invoice tools.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-sm shadow-slate-200/40 space-y-6">
        <span className="inline-block rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
          Effective Date: December 2026
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
          Terms of Service
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
          By accessing or using <strong className="text-[#0F172A]">iLoveSmallPDF</strong> (
          <code>https://ilovesmallpdf.in</code>), you agree to these Terms of Service. If you do
          not agree, please discontinue use of the website.
        </p>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">1. Permitted Use</h2>
          <p>
            You may use our tools freely for personal, educational, and commercial workflows,
            provided you own or have permission to process the files you open and comply with all
            applicable laws.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">2. Client-Side Processing &amp; Backups</h2>
          <p>
            Because all tools run locally in your browser without storing copies on our servers,
            you remain solely responsible for keeping backups of your original files and verifying
            the accuracy of exported PDFs, redacted content, resized exam photos, QR codes, and
            generated invoices before submitting or sharing them.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">3. No Legal, Tax, or Financial Advice</h2>
          <p>
            The Invoice Generator and GST calculation helpers are provided solely as formatting
            utilities. Please consult a qualified accountant or tax advisor to confirm compliance
            with your local tax regulations.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">4. Disclaimer of Warranties</h2>
          <p>
            iLoveSmallPDF is provided on an &quot;as is&quot; and &quot;as available&quot; basis
            without warranties of any kind, whether express or implied. While we strive for high
            reliability and accuracy across all browsers, we cannot guarantee uninterrupted service
            or error-free output for every possible file format edge case.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">5. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, iLoveSmallPDF shall not be liable for any
            indirect, incidental, or consequential damages resulting from the use or inability to
            use our website or its tools.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">6. Contact</h2>
          <p>
            Questions about these terms? Visit our{" "}
            <Link href="/contact" className="font-medium text-[#2563EB] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}

