import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfImageLoader } from "@/components/tools/pdf-image/PdfImageLoader";

const tool = getToolById("pdf-image-converter")!;

export const metadata = buildPageMetadata({
  title: "PDF to JPG & PNG Converter Free — High-Res ZIP Export | iLoveSmallPDF",
  description:
    "Turn every page of a PDF into sharp JPG or PNG images and download individually or as a ZIP file directly in your browser. privacy-focused.",
  path: "/pdf-to-jpg",
  keywords: ["pdf to jpg", "pdf to png online free", "convert pdf to image zip"],
});

export default function PdfToJpgAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="PDF to JPG / PNG Converter"
      subheading="Render PDF pages to high-resolution JPG or PNG images and save all at once as a ZIP."
      overridePath="/pdf-to-jpg"
      overrideMetaName="PDF to JPG / PNG — iLoveSmallPDF"
      content={ALIAS_CONTENT["pdf-to-jpg"]}
      overrideMetaDescription="Convert PDF pages to high-resolution JPG or PNG images locally in your browser."
    >
      <PdfImageLoader defaultMode="pdf-to-jpg" />
    </ToolPageLayout>
  );
}

