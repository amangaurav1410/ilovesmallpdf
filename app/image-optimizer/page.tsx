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
    <ToolPageLayout
      tool={tool}
      heading="Compress Image to 20KB, 50KB or 100KB"
      subheading="Hit an exact KB target for exam and government form uploads, or batch-optimise images for the web — in your browser."
    >
      <ImageOptimizerTool defaultTab="standard" />
    </ToolPageLayout>
  );
}

