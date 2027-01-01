import Link from "next/link";
import { ChevronRight, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import {
  CATEGORY_STYLES,
  getRelatedTools,
  type ToolDefinition,
  type ToolFaq,
  type ToolStep,
  type ToolSection,
  type ToolNextStep,
} from "@/lib/tools";
import { PrivacyBadge } from "@/components/layout/PrivacyBadge";
import { AdSlot } from "@/components/layout/AdSlot";
import { ToolIcon } from "@/components/layout/ToolIcon";
import { ToolJsonLd } from "@/components/seo/JsonLd";
import { HowToSection, FaqSection } from "@/components/seo/SeoContent";

export interface ToolPageContent {
  intro: string;
  highlights: string[];
  limitations: string[];
  howToTitle: string;
  steps: ToolStep[];
  faqs: ToolFaq[];
  sections?: ToolSection[];
  nextSteps?: ToolNextStep[];
  guideHref?: string;
  guideLabel?: string;
}

const DEFAULT_LIMITATIONS: Record<string, string[]> = {
  "pdf-editor": [
    "Scanned/image-only PDFs may not contain selectable text to edit.",
    "Custom embedded fonts are matched to the closest available family, so spacing can differ.",
    "Password-protected or heavily corrupted PDFs may not open. Keep a backup of the original.",
  ],
  "video-compressor": [
    "Input support depends on your browser: MP4 and WebM are the safest choices; MOV/M4V may not decode everywhere.",
    "Encoding happens on your device and can take roughly as long as the clip. Keep the tab open.",
    "Very large or 4K files need substantial free memory, especially on phones.",
  ],
  "merge-split-compress-pdf": [
    "Password-protected PDFs must be unlocked before merging, splitting, or compressing.",
    "Compression re-renders pages, so selectable text and links may not be preserved in compressed output.",
    "Large scans are limited by your device memory; compress in smaller batches if a file fails.",
  ],
  "pdf-image-converter": [
    "Supported image inputs are JPG, PNG, and WebP. HEIC photos should be converted first.",
    "High render scales create large images and ZIP files; 2x is enough for most uses.",
    "Password-protected PDFs may not render.",
  ],
  "qr-code-generator": [
    "Static QR codes cannot be edited after printing; test the destination before sharing.",
    "A centre logo reduces scannability, so keep strong colour contrast and test at print size.",
    "Never share a UPI QR without checking the payee name shown by the payment app.",
  ],
  "background-remover": [
    "The first run downloads AI model files to your browser; later runs can reuse the cache.",
    "Hair, glass, transparent objects, and busy backgrounds may need manual touch-up elsewhere.",
    "Large images can be slow or run out of memory on low-end phones.",
  ],
  "image-optimizer": [
    "Exam rules change: always confirm dimensions, file size, background, and name/date requirements in the official notification.",
    "Very small KB targets can reduce sharpness; start from the clearest original photo available.",
    "Supported inputs are JPG, PNG, and WebP.",
  ],
  "pdf-to-word": [
    "Scanned or image-only PDFs have no selectable text; run them through OCR PDF first and proofread the recognised text.",
    "Tables, columns, headers, and exact spacing may differ from the original layout. Check the DOCX before sharing.",
    "Password-protected PDFs may not open. Keep the original PDF as the record copy.",
  ],
  "upi-qr-code-generator": [
    "Static QR codes cannot be edited after printing; test the payee name and amount before displaying one.",
    "Never enter a UPI PIN to receive money, and check printed codes regularly for replacement stickers.",
    "A centre logo reduces scannability, so keep strong contrast and test at the final print size.",
  ],
  "rotate-pdf": [
    "Password-protected PDFs must be unlocked before rotating.",
    "Rotation changes page orientation, not content; a crooked scan stays crooked within the page.",
  ],
  "add-page-numbers-to-pdf": [
    "Numbers sit in the page margin; pages with very tight margins should be checked before printing.",
    "Password-protected PDFs must be unlocked first. Keep the unnumbered original.",
  ],
  "watermark-pdf": [
    "A visible watermark marks status and discourages reuse; it is not copy protection and may be removable with PDF software.",
    "Keep the unwatermarked original separately; this tool does not remove watermarks.",
  ],
  "delete-pdf-pages": ["Deleting removes whole pages; sensitive text on pages you keep is still in the file.", "Password-protected PDFs must be unlocked first. Keep the original as a backup."],
  "crop-pdf": ["Cropping hides margins outside the visible page area; it does not securely delete that content.", "Check stamps, signatures, and page numbers near edges before submitting a cropped copy."],
  "pdf-to-text": ["Scanned or image-only PDFs have no selectable text; run them through OCR PDF first and proofread the recognised text.", "Tables, columns, headers, and footers may arrive out of order. Check the preview before copying."],
  "ocr-pdf": [
    "OCR is best-effort: clear printed pages recognise well, but handwriting, faint or skewed scans, tables, stamps, and small print often contain errors. Proofread names, numbers, and dates against the original.",
    "Hindi (Devanagari) recognition is more error-prone than English, especially conjunct characters and low-resolution scans.",
    "Output is editable plain text (.txt), not a searchable PDF, and layout/formatting is not preserved.",
    "First use downloads the OCR engine and language data (a few MB) to your browser; your document is not uploaded. Runs are limited to 20 pages and 50 MB because recognition uses your device.",
    "Password-protected PDFs must be unlocked first. Keep the original scan as the record copy.",
  ],
  "image-converter": ["Supported inputs are JPG, PNG, and WebP. HEIC photos should be converted on the phone first.", "PNG to JPG removes transparency (it becomes white) and JPG quality settings are lossy."],
  "sign-pdf": ["This places a visible signature drawing on the page; it is not a certificate-based digital signature (DSC).", "Confirm the counterparty accepts a drawn signature for regulated or high-value documents.", "Password-protected PDFs may not open. Keep the unsigned original."],
  "invoice-generator": [
    "This is a formatting tool, not tax advice. Check GST rates, place-of-supply rules, and invoice requirements for your situation.",
    "Drafts are stored only in this browser; clearing site data removes them.",
    "Review totals, GSTINs, and bank details before sending an invoice.",
  ],
};

const DEFAULT_GUIDE_LINKS: Record<string, { href: string; label: string }[]> = {
  "pdf-editor": [
    { href: "/guides/compress-pdf-for-upload", label: "Compress a PDF for an upload limit without ruining readability" },
    { href: "/guides/merge-pdf-files", label: "How to merge PDF files in the right order for forms and email" },
  ],
  "video-compressor": [
    { href: "/guides/compress-video-for-whatsapp", label: "How to compress a video for WhatsApp without making it unwatchable" },
  ],
  "merge-split-compress-pdf": [
    { href: "/guides/merge-pdf-files", label: "How to merge PDF files in the right order for forms and email" },
    { href: "/guides/compress-pdf-for-upload", label: "Compress a PDF for an upload limit without ruining readability" },
  ],
  "pdf-image-converter": [
    { href: "/guides/pdf-to-jpg", label: "PDF to JPG: choose pages, format, and resolution for clear images" },
  ],
  "qr-code-generator": [
    { href: "/guides/upi-qr-safety", label: "UPI QR codes: create, test, and share them safely" },
  ],
  "background-remover": [
    { href: "/guides/exam-photo-mistakes", label: "7 exam photo mistakes that cause upload problems" },
  ],
  "image-optimizer": [
    { href: "/guides/ssc-photo-signature-size", label: "SSC photo and signature: prepare files that upload cleanly" },
    { href: "/guides/upsc-photo-size", label: "UPSC photo preparation: avoid rejection for size or clarity" },
    { href: "/guides/resize-signature-under-kb", label: "How to resize a signature under a KB limit" },
  ],
  "invoice-generator": [
    { href: "/guides/gst-invoice-basics", label: "GST invoice basics for freelancers and small businesses in India" },
  ],
  "pdf-to-word": [
    { href: "/guides/merge-pdf-files", label: "How to merge PDF files in the right order for forms and email" },
  ],
  "upi-qr-code-generator": [
    { href: "/guides/upi-qr-safety", label: "UPI QR codes for shops: create, test, and share them safely" },
  ],
  "rotate-pdf": [
    { href: "/guides/merge-pdf-files", label: "Merge PDF files in the right order for forms and email" },
  ],
  "add-page-numbers-to-pdf": [
    { href: "/guides/merge-pdf-files", label: "Merge first, then number the bundle in sequence" },
  ],
  "watermark-pdf": [
    { href: "/guides/compress-pdf-for-upload", label: "Compress the stamped PDF for an upload limit" },
  ],
  "delete-pdf-pages": [{ href: "/guides/merge-pdf-files", label: "Merge the cleaned pages into one bundle in order" }],
  "crop-pdf": [{ href: "/guides/compress-pdf-for-upload", label: "Crop first, then compress for an upload limit" }],
  "pdf-to-text": [{ href: "/guides/merge-pdf-files", label: "Combine source PDFs before extracting their text" }],
  "ocr-pdf": [{ href: "/guides/compress-pdf-for-upload", label: "Compress the original scan for an upload limit after OCR" }],
  "image-converter": [
    { href: "/guides/exam-photo-mistakes", label: "Exam photo mistakes: wrong format and wrong KB size" },
    { href: "/guides/resize-signature-under-kb", label: "Resize a signature under a KB limit after converting to JPG" },
  ],
  "sign-pdf": [{ href: "/guides/compress-pdf-for-upload", label: "Compress the signed PDF for a portal size limit" }],
};

export function ToolPageLayout({
  tool,
  heading,
  subheading,
  overridePath,
  overrideMetaName,
  overrideMetaDescription,
  content,
  children,
}: {
  tool: ToolDefinition;
  heading?: string;
  subheading?: string;
  overridePath?: string;
  overrideMetaName?: string;
  overrideMetaDescription?: string;
  content?: ToolPageContent;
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
        overrideFaqs={content?.faqs}
        overrideSteps={content?.steps}
        overrideHighlights={content?.highlights}
        overrideHowToTitle={content?.howToTitle}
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
        <section className="no-print mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-8 shadow-sm shadow-slate-200/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                About this {tool.shortName} tool
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
                {content?.intro ?? tool.seoIntro}
              </p>

              <div className="pt-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#64748B] mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
                  Popular Use Cases
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(content?.highlights ?? tool.highlights).map((item) => (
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
                  "Designed to process files in your browser rather than uploading them to our server",
                  "No account registration is required",
                  "Exports do not add a watermark",
                  "Works in modern desktop and mobile browsers; very large files depend on device memory",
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

        <section className="no-print mt-10 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4 sm:p-8">
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
            Limits and things to check
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
            {(content?.limitations ?? DEFAULT_LIMITATIONS[tool.id] ?? []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {content?.guideHref ? (
            <p className="mt-4 text-sm text-[#475569]">
              Read the related guide:{" "}
              <Link href={content.guideHref} className="font-semibold text-[#2563EB] underline">
                {content.guideLabel ?? "Open the related guide"}
              </Link>
              .
            </p>
          ) : (
            (DEFAULT_GUIDE_LINKS[tool.id]?.length ?? 0) > 0 && (
              <div className="mt-4 text-sm text-[#475569]">
                <p className="font-semibold text-[#0F172A]">Related guides</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {DEFAULT_GUIDE_LINKS[tool.id].map((guide) => (
                    <li key={guide.href}>
                      <Link href={guide.href} className="font-semibold text-[#2563EB] underline">
                        {guide.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </section>

        {(content?.sections ?? tool.sections ?? []).map((section) => (
          <section
            key={section.heading}
            className="no-print mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-8 shadow-sm shadow-slate-200/40"
          >
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
              {section.heading}
            </h2>
            {section.paragraphs.map((para) => (
              <p key={para.slice(0, 60)} className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]">
                {para}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {(content?.nextSteps ?? tool.nextSteps ?? []).length > 0 && (
          <section className="no-print mt-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">Next step</h2>
            <ul className="mt-4 space-y-3">
              {(content?.nextSteps ?? tool.nextSteps ?? []).map((step) => (
                <li key={step.href} className="text-sm leading-relaxed text-[#475569]">
                  <Link href={step.href} className="font-semibold text-[#2563EB] underline">
                    {step.label}
                  </Link>{" "}
                  — {step.description}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* How-to Guide (paired with HowTo JSON-LD) */}
        <HowToSection title={content?.howToTitle ?? tool.howToTitle} steps={content?.steps ?? tool.howToSteps} />

        {/* FAQ (paired with FAQPage JSON-LD) */}
        <FaqSection
          title={`Frequently Asked Questions About ${tool.shortName}`}
          faqs={content?.faqs ?? tool.faqs}
        />

        {/* Related Tools (Internal Linking with Descriptive Anchors) */}
        {related.length > 0 && (
          <section className="no-print mt-10">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] mb-4">
              Related Free Browser Tools
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
