import Link from "next/link";
import { ShieldCheck, Zap, Heart } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PrivacyBadge } from "@/components/layout/PrivacyBadge";

export const metadata = buildPageMetadata({
  title: "About iLoveSmallPDF — Our Privacy-First Mission",
  description:
    "Learn how iLoveSmallPDF delivers free, fast, and 100% browser-based PDF, image, QR code, and invoice tools without ever uploading your files.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-sm shadow-slate-200/40 space-y-6">
        <PrivacyBadge text="100% Client-Side Architecture" />
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
          About iLoveSmallPDF
        </h1>
        <p className="text-base leading-relaxed text-[#475569]">
          <strong className="text-[#0F172A]">iLoveSmallPDF</strong> (ilovesmallpdf.in) was built
          with a simple idea: everyday document and image tasks—signing a PDF, shrinking a scan,
          removing a photo background, resizing an exam signature, or sending a GST invoice—should
          not require uploading sensitive personal files to a stranger&apos;s server or paying for
          a bloated monthly subscription.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <ShieldCheck className="h-5 w-5 text-[#10B981] mb-2" />
            <h2 className="font-semibold text-[#0F172A]">Zero Uploads</h2>
            <p className="mt-1 text-sm text-[#475569]">
              Every tool executes locally inside your browser using modern web APIs and
              WebAssembly.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <Zap className="h-5 w-5 text-[#2563EB] mb-2" />
            <h2 className="font-semibold text-[#0F172A]">Instant Speed</h2>
            <p className="mt-1 text-sm text-[#475569]">
              Skip upload progress bars and server queues. Work offline once a tool finishes
              loading.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <Heart className="h-5 w-5 text-[#E11D48] mb-2" />
            <h2 className="font-semibold text-[#0F172A]">Free for Everyone</h2>
            <p className="mt-1 text-sm text-[#475569]">
              Built for students, freelancers, small businesses, and teams worldwide—no logins or
              watermarks.
            </p>
          </div>
        </div>

        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#475569]">
          <h2 className="text-xl font-bold text-[#0F172A]">How Our Technology Works</h2>
          <p>
            Instead of sending documents to backend servers, iLoveSmallPDF leverages open,
            battle-tested browser libraries including <code>pdfjs-dist</code> for rendering PDFs,{" "}
            <code>pdf-lib</code> for genuine PDF editing and merging, HTML5 Canvas for image
            optimization and exam-size compression, and <code>@imgly/background-removal</code>{" "}
            (WebAssembly/ONNX) for local AI background segmentation.
          </p>
          <p>
            Have a question or feature suggestion? Reach out via our{" "}
            <Link href="/contact" className="font-medium text-[#2563EB] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

