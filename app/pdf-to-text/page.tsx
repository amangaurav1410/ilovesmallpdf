import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfToTextTool } from "@/components/tools/pdf-to-text/PdfToTextTool";

const tool = getToolById("pdf-to-text")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function PdfToTextPage() {
  return (
    <ToolPageLayout tool={tool}>
      <PdfToTextTool />
    </ToolPageLayout>
  );
}
