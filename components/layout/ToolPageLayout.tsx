import Link from "next/link";
import { ChevronRight, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import {
  CATEGORY_STYLES,
  getRelatedTools,
  type ToolDefinition,
} from "@/lib/tools";
import { PrivacyBadge } from "@/components/layout/PrivacyBadge";
import { AdSlot } from "@/components/layout/AdSlot";
import { ToolIcon } from "@/components/layout/ToolIcon";
import { ToolJsonLd } from "@/components/seo/JsonLd";
import { HowToSection, FaqSection } from "@/components/seo/SeoContent";

export function ToolPageLayout({
  tool,
  heading,
  subheading,
  overridePath,
  overrideMetaName,
  overrideMetaDescription,
  children,
}: {
  tool: ToolDefinition;
  heading?: string;
  subheading?: string;
  overridePath?: string;
  overrideMetaName?: string;
  overrideMetaDescription?: string;
  children: React.ReactNode;
}) {
  const style = CATEGORY_STYLES[tool.category];
  const related = getRelatedTools(tool);
  const displayHeading = heading ?? tool.name;

  return (
    <>
      <ToolJsonLd
        tool={tool}
        overridePath={overridePath}
        overrideName={overrideMetaName}
        overrideDescription={overrideMetaDescription}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="no-print mb-4 flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B]"
        >
          <Link href="/" className="hover:text-[#2563EB] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <span className="text-[#0F172A] font-medium truncate">{displayHeading}</span>
        </nav>

        {/* Tool Header */}
        <header className="no-print mb-6 flex flex-col gap-3">
          <div className="space-y-2.5 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${style.pillBg} ${style.pillText} ${style.border}`}
              >
                <ToolIcon icon={tool.icon} className="h-3.5 w-3.5" />
                {tool.categoryLabel}
              </span>
              <PrivacyBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              {displayHeading}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {subheading ?? tool.tagline}
            </p>
          </div>
        </header>

        {/* Interactive Tool Workspace */}
        <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-md shadow-slate-200/50 print-invoice-root">
          <div className={`no-print h-1 w-full bg-gradient-to-r ${style.accentBar}`} />
          <div className="p-4 sm:p-6 print:p-0">{children}</div>
        </div>

        {/* Non-intrusive Horizontal Ad Slot below tool */}
        <div className="no-print mt-8">
          <AdSlot format="horizontal" />
        </div>

        {/* Rich Editorial On-Page SEO Overview + Features */}
        <section className="no-print mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm shadow-slate-200/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                Why Use iLoveSmallPDF&apos;s Free {tool.shortName} Tool?
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
                {tool.seoIntro}
              </p>

              <div className="pt-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#64748B] mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
                  Popular Use Cases
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tool.highlights.map((item) => (
                    <span
                      key={`uc-${item}`}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#334155]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-3">
                Built-in Advantages
              </h3>
              <ul className="space-y-2.5">
                {[
                  "100% browser-side — zero file uploads to any server",
                  "No account registration, no email, no daily credit caps",
                  "Clean watermark-free exports on desktop & mobile",
                  "Works fast on Windows, macOS, Android, iOS & ChromeOS",
                ].map((adv) => (
                  <li key={adv} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#10B981]" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How-to Guide (paired with HowTo JSON-LD) */}
        <HowToSection title={tool.howToTitle} steps={tool.howToSteps} />

        {/* FAQ (paired with FAQPage JSON-LD) */}
        <FaqSection
          title={`Frequently Asked Questions About ${tool.shortName}`}
          faqs={tool.faqs}
        />

        {/* Related Tools (Internal Linking with Descriptive Anchors) */}
        {related.length > 0 && (
          <section className="no-print mt-10">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] mb-4">
              Related Free Browser Tools
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((rel) => {
                const relStyle = CATEGORY_STYLES[rel.category];
                return (
                  <Link
                    key={rel.id}
                    href={rel.href}
                    className={`group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm shadow-slate-200/40 ${relStyle.hoverBorder} hover:shadow-md transition-all`}
                  >
                    <div>
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${relStyle.gradient} text-white shadow-sm`}
                      >
                        <ToolIcon icon={rel.icon} className="h-5 w-5" />
                      </span>
                      <h3 className="mt-3 text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        {rel.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569] line-clamp-2">
                        {rel.tagline}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                      Try {rel.shortName}
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
