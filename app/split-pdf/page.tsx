import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfSuiteLoader } from "@/components/tools/pdf-suite/PdfSuiteLoader";

const tool = getToolById("merge-split-compress-pdf")!;

export const metadata = buildPageMetadata({
  title: "Split PDF Online Free — Extract Pages or Export ZIP | iLoveSmallPDF",
  description:
    "Split PDFs by custom page range (e.g. 1-3, 5) or burst every page into individual PDFs as a ZIP archive directly in your browser. privacy-focused.",
  path: "/split-pdf",
  keywords: ["split pdf", "extract pdf pages", "pdf splitter zip online"],
});

export default function SplitPdfAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Split PDF Online Free"
      subheading="Extract specific page ranges or split every page into separate PDFs and download as ZIP."
      overridePath="/split-pdf"
      overrideMetaName="Split PDF — iLoveSmallPDF"
      content={ALIAS_CONTENT["split-pdf"]}
      overrideMetaDescription="Split PDFs into separate pages or extract ranges locally in your browser."
    >
      <PdfSuiteLoader defaultTab="split" />
    </ToolPageLayout>
  );
}

