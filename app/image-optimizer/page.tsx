import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { ImageOptimizerTool } from "@/components/tools/image-optimizer/ImageOptimizerTool";

const tool = getToolById("image-optimizer")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function ImageOptimizerPage() {
  return (
    <ToolPageLayout tool={tool}>
      <ImageOptimizerTool defaultTab="standard" />
    </ToolPageLayout>
  );
}

