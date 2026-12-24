import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { ImageOptimizerTool } from "@/components/tools/image-optimizer/ImageOptimizerTool";

const tool = getToolById("image-optimizer")!;

export const metadata = buildPageMetadata({
  title: "Exam Photo & Signature Resizer (20KB, 50KB, SSC/UPSC) | iLoveSmallPDF",
  description:
    "Resize passport photos (3.5×4.5 cm) and signatures (140×60 px) under 20KB, 50KB, or 100KB for SSC, UPSC, and government forms. privacy-focused.",
  path: "/exam-photo-signature-resizer",
  keywords: [
    "exam photo resizer",
    "signature resizer 20kb",
    "ssc photo resizer 50kb",
    "upsc photo resize",
    "passport photo 3.5x4.5 cm",
  ],
});

export default function ExamPhotoResizerAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Exam Photo & Signature Resizer"
      subheading="Automatically compress photos and signatures under 20KB, 50KB, 100KB, or custom KB limits for SSC, UPSC & passport forms."
      overridePath="/exam-photo-signature-resizer"
      overrideMetaName="Exam Photo & Signature Resizer — iLoveSmallPDF"
      content={ALIAS_CONTENT["exam-photo-signature-resizer"]}
      overrideMetaDescription="Compress passport photos and signatures under 20KB, 50KB, or 100KB directly in your browser."
    >
      <ImageOptimizerTool defaultTab="exam" />
    </ToolPageLayout>
  );
}

