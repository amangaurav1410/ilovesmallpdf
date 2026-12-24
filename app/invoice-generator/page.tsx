import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { InvoiceGeneratorTool } from "@/components/tools/invoice/InvoiceGeneratorTool";

const tool = getToolById("invoice-generator")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function InvoiceGeneratorPage() {
  return (
    <ToolPageLayout tool={tool}>
      <InvoiceGeneratorTool />
    </ToolPageLayout>
  );
}

