"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const PdfEditorTool = dynamic(
  () => import("@/components/tools/pdf-editor/PdfEditorTool").then((m) => m.PdfEditorTool),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center py-20 text-[#475569]">
        <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
        <p className="mt-3 text-sm font-medium">Loading PDF Editor workspace…</p>
      </div>
    ),
  }
);

export function PdfEditorLoader({ variant }: { variant?: "sign" } = {}) {
  return <PdfEditorTool initialTool={variant === "sign" ? "draw" : "edit-text"} />;
}

