import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfSuiteLoader } from "@/components/tools/pdf-suite/PdfSuiteLoader";

const tool = getToolById("merge-split-compress-pdf")!;

export const metadata = buildPageMetadata({
  title: "Merge PDF Online Free — Combine PDFs | iLoveSmallPDF",
  description:
    "Combine multiple PDF files into one document in your browser. Drag to reorder, download without watermarks, and keep files on your device.",
  path: "/merge-pdf",
  keywords: ["merge pdf", "combine pdf online free", "join pdf files privately"],
});

export default function MergePdfAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Merge PDF Online Free"
      subheading="Combine multiple PDF files in your chosen order — file processing in your browser, no watermarks."
      overridePath="/merge-pdf"
      overrideMetaName="Merge PDF — iLoveSmallPDF"
      content={ALIAS_CONTENT["merge-pdf"]}
      overrideMetaDescription="Combine multiple PDF files into one document directly in your browser."
    >
      <PdfSuiteLoader defaultTab="merge" />
    </ToolPageLayout>
  );
}

