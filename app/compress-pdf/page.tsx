import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfSuiteLoader } from "@/components/tools/pdf-suite/PdfSuiteLoader";

const tool = getToolById("merge-split-compress-pdf")!;

export const metadata = buildPageMetadata({
  title: "Compress PDF Online Free — Reduce File Size | iLoveSmallPDF",
  description:
    "Shrink large PDF files in your browser with Light, Recommended or Extreme compression, and compare before-and-after sizes before downloading.",
  path: "/compress-pdf",
  keywords: ["compress pdf", "reduce pdf size online", "shrink pdf free"],
});

export default function CompressPdfAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Compress PDF Online Free"
      subheading="Reduce PDF file size directly in your browser with before/after file-size comparison."
      overridePath="/compress-pdf"
      overrideMetaName="Compress PDF — iLoveSmallPDF"
      content={ALIAS_CONTENT["compress-pdf"]}
      overrideMetaDescription="Compress PDF files inside your browser and compare before-and-after sizes."
    >
      <PdfSuiteLoader defaultTab="compress" />
    </ToolPageLayout>
  );
}

