import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { PdfSecurityTool } from "@/components/tools/pdf-security/PdfSecurityTool";

const tool = getToolById("protect-pdf")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function ProtectPdfPage() {
  return (
    <ToolPageLayout tool={tool}>
      <PdfSecurityTool mode="protect" />
    </ToolPageLayout>
  );
}
