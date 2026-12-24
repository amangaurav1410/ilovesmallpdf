"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FilePenLine, Home, ImageDown, Layers, LayoutGrid } from "lucide-react";

const ITEMS = [
  { href: "/", label: "Home", icon: Home, matches: ["/"] },
  { href: "/pdf-editor", label: "Edit PDF", icon: FilePenLine, matches: ["/pdf-editor"] },
  {
    href: "/merge-pdf",
    label: "Merge",
    icon: Layers,
    matches: ["/merge-pdf", "/split-pdf", "/compress-pdf", "/merge-split-compress-pdf"],
  },
  {
    href: "/exam-photo-signature-resizer",
    label: "Resize",
    icon: ImageDown,
    matches: ["/exam-photo-signature-resizer", "/image-optimizer"],
  },
  {
    href: "/#tools",
    label: "All Tools",
    icon: LayoutGrid,
    matches: [
      "/video-compressor",
      "/pdf-image-converter",
      "/images-to-pdf",
      "/pdf-to-jpg",
      "/qr-code-generator",
      "/background-remover",
      "/invoice-generator",
      "/guides",
    ],
  },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile tools"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#CBD5E1] bg-white/95 shadow-[0_-8px_24px_rgba(15,23,42,0.10)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-5">
        {ITEMS.map((item) => {
          const active =
            item.matches.includes(pathname as never) ||
            (item.href === "/#tools" && pathname.startsWith("/guides/"));
          const Icon = item.icon;
          return (
            <li key={item.label} className="min-w-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-16 min-h-12 w-full flex-col items-center justify-center gap-1 px-1 text-[11px] leading-none transition-colors ${
                  active
                    ? "font-extrabold text-[#1D4ED8]"
                    : "font-semibold text-[#475569] active:bg-[#EFF6FF]"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-0 h-1 rounded-b-full bg-[#2563EB]"
                  />
                )}
                <Icon
                  className={`h-6 w-6 ${active ? "stroke-[2.6]" : "stroke-2"}`}
                  aria-hidden="true"
                />
                <span className="max-w-full truncate">{item.label}</span>
                {active && <span className="sr-only">(current page)</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
