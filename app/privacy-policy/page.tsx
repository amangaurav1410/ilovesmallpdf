import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { PrivacyBadge } from "@/components/layout/PrivacyBadge";

export const metadata = buildPageMetadata({
  title: "Privacy Policy — iLoveSmallPDF",
  description:
    "Read the iLoveSmallPDF privacy policy. Learn how our 100% browser-based tools keep your files private and how cookies and advertising are handled.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-sm shadow-slate-200/40 space-y-6">
        <PrivacyBadge text="Last Updated: December 2026" />
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
          Privacy Policy
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
          At <strong className="text-[#0F172A]">iLoveSmallPDF</strong> (
          <code>https://ilovesmallpdf.in</code>), privacy is built directly into our architecture.
          This Privacy Policy explains what happens when you visit our site and use our browser
          tools.
        </p>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">1. Zero File Uploads</h2>
          <p>
            All file processing—including PDF editing, merging, splitting, compressing, PDF/image
            conversion, AI background removal, image resizing, QR code generation, and invoice PDF
            creation—takes place strictly on your own device inside your web browser. We do not
            upload, store, inspect, sell, or share any files you open in our tools.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">2. Local Browser Storage</h2>
          <p>
            Certain convenience features—specifically the Invoice Generator draft auto-save—store
            your form fields inside your browser&apos;s <code>localStorage</code> so your work
            persists across page reloads. This data never leaves your browser and can be erased at
            any time using the <em>Clear Draft</em> button or by clearing site data in your browser
            settings.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">3. Cookies &amp; Advertising</h2>
          <p>
            We may use third-party advertising networks such as Google AdSense to keep
            iLoveSmallPDF free. Third-party vendors, including Google, use cookies to serve ads
            based on a user&apos;s prior visits to this website or other websites. You can opt out
            of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563EB] hover:underline"
            >
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563EB] hover:underline"
            >
              www.aboutads.info
            </a>
            .
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">4. External Resources (AI Models)</h2>
          <p>
            When you use the AI Background Remover tool for the first time, your browser may fetch
            WebAssembly runtime and ONNX model files from a public CDN so segmentation can execute
            locally. Your uploaded image is never transmitted to that CDN or any external AI API.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">5. Children&apos;s Privacy</h2>
          <p>
            iLoveSmallPDF does not knowingly collect personal information from children under 13.
            Because we do not require accounts or collect uploaded documents, no personal content
            is gathered by our platform.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          <h2 className="text-xl font-bold text-[#0F172A]">6. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please reach out via our{" "}
            <Link href="/contact" className="font-medium text-[#2563EB] hover:underline">
              Contact page
            </Link>{" "}
            or email{" "}
            <a
              href="mailto:support@ilovesmallpdf.in"
              className="font-medium text-[#2563EB] hover:underline"
            >
              support@ilovesmallpdf.in
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}

