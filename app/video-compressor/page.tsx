import { getToolById } from "@/lib/tools";
import { buildPageMetadata } from "@/lib/seo";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { VideoCompressorLoader } from "@/components/tools/video-compressor/VideoCompressorLoader";

const tool = getToolById("video-compressor")!;

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.href,
  keywords: tool.keywords,
});

export default function VideoCompressorPage() {
  return (
    <ToolPageLayout tool={tool}>
      <VideoCompressorLoader />
    </ToolPageLayout>
  );
}

