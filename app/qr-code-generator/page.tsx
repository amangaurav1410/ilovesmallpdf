import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { QrCodeGeneratorTool } from "@/components/tools/qr-code/QrCodeGeneratorTool";

const tool = getToolById("qr-code-generator")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function QrCodeGeneratorPage() {
  return (
    <ToolPageLayout tool={tool}>
      <QrCodeGeneratorTool />
    </ToolPageLayout>
  );
}

