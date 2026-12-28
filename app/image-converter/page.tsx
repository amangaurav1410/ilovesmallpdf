import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { ImageConverterTool } from "@/components/tools/image-converter/ImageConverterTool";

const tool = getToolById("image-converter")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function ImageConverterPage() {
  return (
    <ToolPageLayout tool={tool}>
      <ImageConverterTool />
    </ToolPageLayout>
  );
}
