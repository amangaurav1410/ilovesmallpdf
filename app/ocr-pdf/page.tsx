import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { OcrPdfTool } from "@/components/tools/ocr-pdf/OcrPdfTool";

const tool = getToolById("ocr-pdf")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function OcrPdfPage() {
  return (
    <ToolPageLayout tool={tool}>
      <OcrPdfTool />
    </ToolPageLayout>
  );
}
