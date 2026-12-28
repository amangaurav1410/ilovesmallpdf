import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "iLoveSmallPDF — Free PDF, Video, Image & Invoice Tools",
    short_name: "iLoveSmallPDF",
    description:
      "Edit existing PDF text with a close font match, compress MP4, MOV, or WebM videos, merge/split/compress PDFs, remove backgrounds with browser AI, resize exam photos, generate QR codes & create GST invoices — privacy-focused in your browser.",
    id: "/",
    start_url: "/",
    scope: "/",
    lang: "en-IN",
    display: "standalone",
    background_color: "#F4F7FB",
    theme_color: "#2563EB",
    categories: ["utilities", "productivity", "business"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/512",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

