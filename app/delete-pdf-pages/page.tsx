import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfPageToolsTool } from "@/components/tools/pdf-page-tools/PdfPageToolsTool";

const tool = getToolById("delete-pdf-pages")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function DeletePdfPagesPage() {
  return (
    <ToolPageLayout tool={tool}>
      <PdfPageToolsTool mode="delete-pages" />
    </ToolPageLayout>
  );
}
