import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfImageLoader } from "@/components/tools/pdf-image/PdfImageLoader";

const tool = getToolById("pdf-image-converter")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function PdfImageConverterPage() {
  return (
    <ToolPageLayout tool={tool}>
      <PdfImageLoader defaultMode="images-to-pdf" />
    </ToolPageLayout>
  );
}

