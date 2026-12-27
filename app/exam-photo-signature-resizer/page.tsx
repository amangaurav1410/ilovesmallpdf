import { getToolById } from "@/lib/tools";
import { ALIAS_CONTENT } from "@/lib/alias-content";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { ImageOptimizerTool } from "@/components/tools/image-optimizer/ImageOptimizerTool";

const tool = getToolById("image-optimizer")!;

export const metadata = buildPageMetadata({
  title: "SSC Signature Resize 10KB–20KB & Exam Photo | iLoveSmallPDF",
  description:
    "Resize an SSC signature to 10KB–20KB and exam photos/signatures for UPSC, IBPS, NEET and JEE under 20KB, 50KB or 100KB targets.",
  path: "/exam-photo-signature-resizer",
  keywords: [
    "ssc signature resize 10kb 20kb",
    "exam photo resizer",
    "signature resizer 20kb",
    "neet jee photo signature size",
    "upsc photo resize",
    "passport photo 3.5x4.5 cm",
  ],
});

export default function ExamPhotoResizerAliasPage() {
  return (
    <ToolPageLayout
      tool={tool}
      heading="Exam Photo & Signature Resizer — SSC Signature 10KB–20KB"
      subheading="SSC now captures your photo live, so resize the signature you upload (10KB–20KB); photo and signature targets for UPSC, IBPS, NEET & JEE too."
      overridePath="/exam-photo-signature-resizer"
      overrideMetaName="Exam Photo & Signature Resizer — iLoveSmallPDF"
      content={ALIAS_CONTENT["exam-photo-signature-resizer"]}
      overrideMetaDescription="Compress passport photos and signatures under 20KB, 50KB, or 100KB directly in your browser."
    >
      <ImageOptimizerTool defaultTab="exam" />
    </ToolPageLayout>
  );
}

