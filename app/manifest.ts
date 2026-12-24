import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "iLoveSmallPDF — Free & Private PDF, Video, Image & Invoice Tools",
    short_name: "iLoveSmallPDF",
    description:
      "Edit existing PDF text in the same font, compress MP4/WebM videos, merge/split/compress PDFs, remove backgrounds with browser AI, resize exam photos, generate QR codes & create GST invoices — 100% private with zero uploads.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F7FB",
    theme_color: "#2563EB",
    categories: ["utilities", "productivity", "business"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

