import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfSuiteLoader } from "@/components/tools/pdf-suite/PdfSuiteLoader";

const tool = getToolById("merge-split-compress-pdf")!;

export const metadata = buildPageMetadata({
  title: "Merge PDF Online Free — No Upload | iLoveSmallPDF",
  description:
    "Merge PDF files into one document without uploading them. Reorder with thumbnails, merge on mobile, and download without watermarks.",
  path: "/merge-pdf",
  keywords: ["merge pdf online free", "merge pdf without uploading", "merge pdf on mobile", "combine pdf files into one"],
});

export default function MergePdfAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Merge PDF Online Free — Without Uploading"
      subheading="Combine multiple PDF files in your chosen order on desktop or mobile — processing stays in your browser, no watermarks."
      overridePath="/merge-pdf"
      overrideMetaName="Merge PDF — iLoveSmallPDF"
      content={ALIAS_CONTENT["merge-pdf"]}
      overrideMetaDescription="Combine multiple PDF files into one document directly in your browser."
    >
      <PdfSuiteLoader defaultTab="merge" />
    </ToolPageLayout>
  );
}

