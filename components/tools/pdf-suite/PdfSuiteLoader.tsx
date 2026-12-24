"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import type { PdfSuiteTab } from "@/components/tools/pdf-suite/MergeSplitCompressTool";

const MergeSplitCompressTool = dynamic(
  () =>
    import("@/components/tools/pdf-suite/MergeSplitCompressTool").then(
      (m) => m.MergeSplitCompressTool
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center py-20 text-[#475569]">
        <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
        <p className="mt-3 text-sm font-medium">Loading PDF workspace…</p>
      </div>
    ),
  }
);

export function PdfSuiteLoader({ defaultTab = "merge" }: { defaultTab?: PdfSuiteTab }) {
  return <MergeSplitCompressTool defaultTab={defaultTab} />;
}

