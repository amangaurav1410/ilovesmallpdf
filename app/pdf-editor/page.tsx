import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfEditorLoader } from "@/components/tools/pdf-editor/PdfEditorLoader";

const tool = getToolById("pdf-editor")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function PdfEditorPage() {
  return (
    <ToolPageLayout tool={tool}>
      <PdfEditorLoader />
    </ToolPageLayout>
  );
}

