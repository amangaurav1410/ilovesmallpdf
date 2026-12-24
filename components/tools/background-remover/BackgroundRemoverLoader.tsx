"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const BackgroundRemoverTool = dynamic(
  () =>
    import("@/components/tools/background-remover/BackgroundRemoverTool").then(
      (m) => m.BackgroundRemoverTool
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center py-20 text-[#475569]">
        <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
        <p className="mt-3 text-sm font-medium">Loading AI Background Remover…</p>
      </div>
    ),
  }
);

export function BackgroundRemoverLoader() {
  return <BackgroundRemoverTool />;
}

