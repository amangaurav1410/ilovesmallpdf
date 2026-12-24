import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfImageLoader } from "@/components/tools/pdf-image/PdfImageLoader";

const tool = getToolById("pdf-image-converter")!;

export const metadata = buildPageMetadata({
  title: "Images to PDF Converter Free — JPG, PNG & WebP to PDF | iLoveSmallPDF",
  description:
    "Combine JPG, PNG, and WebP images into a single A4, Letter, or Fit-Image PDF with custom margins directly in your browser. Files processed in your browser.",
  path: "/images-to-pdf",
  keywords: ["images to pdf", "jpg to pdf free", "png to pdf converter"],
});

export default function ImagesToPdfAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Images to PDF Converter"
      subheading="Convert multiple JPG, PNG, or WebP photos into a clean, printable PDF locally in your browser."
      overridePath="/images-to-pdf"
      overrideMetaName="Images to PDF Converter — iLoveSmallPDF"
      content={ALIAS_CONTENT["images-to-pdf"]}
      overrideMetaDescription="Combine JPG, PNG, and WebP images into a single PDF directly in your browser."
    >
      <PdfImageLoader defaultMode="images-to-pdf" />
    </ToolPageLayout>
  );
}

