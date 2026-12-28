import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfEditorLoader } from "@/components/tools/pdf-editor/PdfEditorLoader";

const tool = getToolById("sign-pdf")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function SignPdfPage() {
  return (
    <ToolPageLayout tool={tool}>
      <PdfEditorLoader variant="sign" />
    </ToolPageLayout>
  );
}
