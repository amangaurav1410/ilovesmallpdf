import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { GUIDES, getGuideBySlug, guideWordCount } from "@/lib/guides";
import { buildPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { FaqSection } from "@/components/seo/SeoContent";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return buildPageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: "article",
    category: guide.category,
    publishedTime: guide.published,
    modifiedTime: guide.updated,
    authors: [SITE_NAME],
    keywords: [guide.category.toLowerCase(), guide.toolLabel.toLowerCase()],
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const related = guide.related
    .map((relatedSlug) => getGuideBySlug(relatedSlug))
    .filter(Boolean);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
    },
    image: `${SITE_URL}/opengraph-image`,
    inLanguage: "en-IN",
    articleSection: guide.category,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    wordCount: guideWordCount(guide),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-[#64748B]">
        <Link href="/" className="hover:text-[#2563EB]">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/guides" className="hover:text-[#2563EB]">Guides</Link>
        <span aria-hidden="true"> / </span>
        <span className="font-medium text-[#0F172A]">{guide.title}</span>
      </nav>

      <article className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">{guide.category}</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-sm text-[#64748B]">
          Published {guide.published} • Updated {guide.updated} • {guideWordCount(guide)} words
        </p>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-[#334155]">
          {guide.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <aside className="mt-7 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
          <h2 className="font-bold text-[#0F172A]">Use the related tool</h2>
          <p className="mt-1 text-sm text-[#475569]">
            Open the {guide.toolLabel} when you are ready to prepare the file.
          </p>
          <Link
            href={guide.toolHref}
            className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white"
          >
            Open {guide.toolLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>

        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-9">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">{section.heading}</h2>
            <div className="mt-3 space-y-4 leading-relaxed text-[#475569]">
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#475569]">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-10 rounded-2xl bg-[#F8FAFC] p-5 sm:p-6">
          <h2 className="text-2xl font-bold text-[#0F172A]">Step by step</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-[#475569]">
            {guide.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-[#0F172A]">Final checklist</h2>
          <ul className="mt-4 space-y-2.5">
            {guide.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[#475569]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-8 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-sm leading-relaxed text-[#475569]">
          Requirements can change. For exam, tax, banking, or government uploads, always
          confirm the current official notification or guidance before submitting.
        </p>
      </article>

      <FaqSection faqs={guide.faqs} />

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-[#0F172A]">Related guides</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((item) => item && (
              <Link key={item.slug} href={`/guides/${item.slug}`} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 font-semibold text-[#0F172A] shadow-sm hover:border-[#93C5FD] hover:text-[#2563EB]">
                {item.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
