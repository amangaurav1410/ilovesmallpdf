import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfSuiteLoader } from "@/components/tools/pdf-suite/PdfSuiteLoader";

const tool = getToolById("merge-split-compress-pdf")!;

export const metadata = buildPageMetadata({
  title: "Compress PDF Online Free — Reduce PDF File Size Privately | iLoveSmallPDF",
  description:
    "Shrink large PDF files right in your browser with Light, Recommended, or Extreme compression. See exact KB/MB savings instantly with zero uploads.",
  path: "/compress-pdf",
  keywords: ["compress pdf", "reduce pdf size online", "shrink pdf free"],
});

export default function CompressPdfAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Compress PDF Online Free"
      subheading="Reduce PDF file size directly in your browser with instant before/after savings."
      overridePath="/compress-pdf"
      overrideMetaName="Compress PDF — iLoveSmallPDF"
      overrideMetaDescription="Compress PDF files securely inside your browser with zero uploads."
    >
      <PdfSuiteLoader defaultTab="compress" />
    </ToolPageLayout>
  );
}

