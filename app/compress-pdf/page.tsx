import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfSuiteLoader } from "@/components/tools/pdf-suite/PdfSuiteLoader";

const tool = getToolById("merge-split-compress-pdf")!;

export const metadata = buildPageMetadata({
  title: "Compress PDF Online Free — Reduce PDF File Size Privately | iLoveSmallPDF",
  description:
    "Shrink large PDF files right in your browser with Light, Recommended, or Extreme compression. Compare before and after file sizes in your browser.",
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
      overrideMetaDescription="Compress PDF files securely inside your browser in your browser."
    >
      <PdfSuiteLoader defaultTab="compress" />
    </ToolPageLayout>
  );
}

