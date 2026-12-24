import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { GUIDES, guideWordCount } from "@/lib/guides";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "Guides: Exam Photos, PDF, GST & UPI QR | iLoveSmallPDF",
  description:
    "Practical, dated guides for SSC/UPSC/bank exam photos, PDF merging and compression, WhatsApp video, GST invoices, and UPI QR safety.",
  path: "/guides",
  keywords: ["exam photo guide", "compress pdf guide", "gst invoice guide", "upi qr safety"],
});

export default function GuidesPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "iLoveSmallPDF Guides",
    itemListElement: GUIDES.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.title,
      url: `${SITE_URL}/guides/${guide.slug}`,
      description: guide.description,
    })),
  };
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }]} />
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-[#64748B]">
        <Link href="/" className="hover:text-[#2563EB]">Home</Link>
        <span aria-hidden="true"> / </span>
        <span className="font-medium text-[#0F172A]">Guides</span>
      </nav>
      <header className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
          <BookOpen className="h-4 w-4" aria-hidden="true" /> Practical guides
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
          Guides for forms, files, and small-business tasks
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
          Step-by-step help for the jobs behind the tools: preparing exam uploads,
          meeting PDF size limits, sharing videos, issuing GST invoices, and using UPI
          QR codes safely. Exam and tax rules change, so each relevant guide reminds you
          to check the current official source.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex min-h-56 flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm shadow-slate-200/40 transition hover:border-[#93C5FD] hover:shadow-md"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                {guide.category}
              </p>
              <h2 className="mt-2 text-lg font-bold leading-snug text-[#0F172A] group-hover:text-[#2563EB]">
                {guide.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">
                {guide.description}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3 text-xs font-semibold text-[#64748B]">
              <span>
                Updated {guide.updated} • {Math.max(3, Math.round(guideWordCount(guide) / 200))} min read
              </span>
              <span className="inline-flex items-center gap-1 text-[#2563EB]">
                Read guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
