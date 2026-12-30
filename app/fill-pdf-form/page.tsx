import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { FillPdfFormTool } from "@/components/tools/fill-pdf-form/FillPdfFormTool";

const tool = getToolById("fill-pdf-form")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function FillPdfFormPage() {
  return (
    <ToolPageLayout tool={tool}>
      <FillPdfFormTool />
    </ToolPageLayout>
  );
}
