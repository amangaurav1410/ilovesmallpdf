import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfPageToolsTool } from "@/components/tools/pdf-page-tools/PdfPageToolsTool";

const tool = getToolById("add-page-numbers-to-pdf")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function AddPageNumbersPage() {
  return (
    <ToolPageLayout tool={tool}>
      <PdfPageToolsTool mode="page-numbers" />
    </ToolPageLayout>
  );
}
