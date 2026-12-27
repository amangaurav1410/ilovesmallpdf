import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfSuiteLoader } from "@/components/tools/pdf-suite/PdfSuiteLoader";

const tool = getToolById("merge-split-compress-pdf")!;

export const metadata = buildPageMetadata({
  title: "Compress PDF to 100KB/200KB Online Free | iLoveSmallPDF",
  description:
    "Compress a PDF to a 100KB, 200KB or custom KB target for form uploads, in your browser. Compare before-and-after sizes before downloading.",
  path: "/compress-pdf",
  keywords: ["compress pdf to 100kb", "compress pdf to 200kb", "reduce pdf size online", "pdf size reducer for upload"],
});

export default function CompressPdfAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Compress PDF to 100KB, 200KB or a Custom KB Target"
      subheading="Set the exact KB limit your form allows and compress in your browser, with before/after size comparison."
      overridePath="/compress-pdf"
      overrideMetaName="Compress PDF to 100KB/200KB — iLoveSmallPDF"
      content={ALIAS_CONTENT["compress-pdf"]}
      overrideMetaDescription="Compress a PDF to a 100KB, 200KB or custom KB target inside your browser and compare before-and-after sizes."
    >
      <PdfSuiteLoader defaultTab="compress" />
    </ToolPageLayout>
  );
}

