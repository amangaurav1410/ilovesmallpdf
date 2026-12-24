"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import type { ConverterMode } from "@/components/tools/pdf-image/PdfImageConverterTool";

const PdfImageConverterTool = dynamic(
  () =>
    import("@/components/tools/pdf-image/PdfImageConverterTool").then(
      (m) => m.PdfImageConverterTool
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center py-20 text-[#475569]">
        <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
        <p className="mt-3 text-sm font-medium">Loading Converter…</p>
      </div>
    ),
  }
);

export function PdfImageLoader({
  defaultMode = "images-to-pdf",
}: {
  defaultMode?: ConverterMode;
}) {
  return <PdfImageConverterTool defaultMode={defaultMode} />;
}

