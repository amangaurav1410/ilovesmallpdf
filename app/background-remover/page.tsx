import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { BackgroundRemoverLoader } from "@/components/tools/background-remover/BackgroundRemoverLoader";

const tool = getToolById("background-remover")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function BackgroundRemoverPage() {
  return (
    <ToolPageLayout tool={tool}>
      <BackgroundRemoverLoader />
    </ToolPageLayout>
  );
}

