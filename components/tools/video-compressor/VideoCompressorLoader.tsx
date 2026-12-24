"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const VideoCompressorTool = dynamic(
  () =>
    import("@/components/tools/video-compressor/VideoCompressorTool").then(
      (m) => m.VideoCompressorTool
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center py-20 text-[#475569]">
        <Loader2 className="h-8 w-8 animate-spin text-[#0891B2]" />
        <p className="mt-3 text-sm font-medium">Loading Video Compressor…</p>
      </div>
    ),
  }
);

export function VideoCompressorLoader() {
  return <VideoCompressorTool />;
}

