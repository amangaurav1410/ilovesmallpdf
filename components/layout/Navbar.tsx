"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, FileText, ShieldCheck } from "lucide-react";
import { TOOLS, CATEGORY_STYLES } from "@/lib/tools";
import { ToolIcon } from "@/components/layout/ToolIcon";

export function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenus = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  const pdfTools = TOOLS.filter((t) => t.category === "pdf");
  const mediaAndBizTools = TOOLS.filter((t) => t.category !== "pdf");

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-[#E2E8F0]/90 bg-white/90 backdrop-blur-lg">
      <div className="h-[2.5px] w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#10B981]" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenus}
          className="flex items-center gap-2.5 font-extrabold tracking-tight text-[#0F172A] hover:opacity-90 transition-opacity"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#4F46E5] text-white shadow-md shadow-[#2563EB]/25">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg sm:text-xl leading-none">
            iLove<span className="bg-gradient-to-r from-[#2563EB] to-[#4F46E5] bg-clip-text text-transparent">SmallPDF</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              All {TOOLS.length} Tools
              <ChevronDown
                className={`h-4 w-4 text-[#64748B] transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full mt-2 w-[610px] rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xl shadow-slate-300/50">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-[#E11D48]">
                      PDF Suite
                    </p>
                    <div className="space-y-1">
                      {pdfTools.map((tool) => {
                        const style = CATEGORY_STYLES[tool.category];
                        return (
                          <Link
                            key={tool.id}
                            href={tool.href}
                            onClick={closeMenus}
                            className="flex items-start gap-3 rounded-xl p-2 hover:bg-[#F8FAFC] transition-colors"
                          >
                            <span
                              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${style.gradient} text-white shadow-sm`}
                            >
                              <ToolIcon icon={tool.icon} className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                                {tool.shortName}
                                {tool.badge && (
                                  <span className="rounded-full bg-[#EFF6FF] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#2563EB]">
                                    {tool.badge}
                                  </span>
                                )}
                              </span>
                              <span className="block text-xs text-[#64748B] line-clamp-1">
                                {tool.tagline}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                      Video, Image, AI &amp; Business
                    </p>
                    <div className="space-y-1">
                      {mediaAndBizTools.map((tool) => {
                        const style = CATEGORY_STYLES[tool.category];
                        return (
                          <Link
                            key={tool.id}
                            href={tool.href}
                            onClick={closeMenus}
                            className="flex items-start gap-3 rounded-xl p-2 hover:bg-[#F8FAFC] transition-colors"
                          >
                            <span
                              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${style.gradient} text-white shadow-sm`}
                            >
                              <ToolIcon icon={tool.icon} className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                                {tool.shortName}
                                {tool.badge && (
                                  <span className="rounded-full bg-[#ECFEFF] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#0E7490]">
                                    {tool.badge}
                                  </span>
                                )}
                              </span>
                              <span className="block text-xs text-[#64748B] line-clamp-1">
                                {tool.tagline}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {[
            { href: "/pdf-editor", label: "PDF Editor", matches: ["/pdf-editor"] },
            {
              href: "/video-compressor",
              label: "Video Compressor",
              matches: ["/video-compressor"],
            },
            {
              href: "/merge-split-compress-pdf",
              label: "Merge / Compress",
              matches: ["/merge-split-compress-pdf", "/merge-pdf", "/split-pdf", "/compress-pdf"],
            },
            {
              href: "/background-remover",
              label: "BG Remover",
              matches: ["/background-remover"],
            },
            {
              href: "/image-optimizer",
              label: "Image Resizer",
              matches: ["/image-optimizer", "/exam-photo-signature-resizer"],
            },
            {
              href: "/invoice-generator",
              label: "Invoices",
              matches: ["/invoice-generator"],
            },
          ].map((nav) => {
            const active = nav.matches.includes(pathname);
            return (
              <Link
                key={nav.href}
                href={nav.href}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                    : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                }`}
              >
                {nav.label}
              </Link>
            );
          })}
            <Link
              href="/qr-code-generator"
              className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                pathname === "/qr-code-generator"
                  ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                  : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              }`}
            >
              QR Codes
            </Link>
            <Link
              href="/guides"
              className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith("/guides")
                  ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                  : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              }`}
            >
              Guides
            </Link>
            <Link
              href="/faq"
              className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                pathname === "/faq"
                  ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                  : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              }`}
            >
              FAQ
            </Link>
        </nav>

        {/* Right trust pill */}
        <div className="hidden xl:flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 text-xs font-semibold text-[#047857]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
          Browser-based
        </div>

        {/* Mobile Drawer Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex xl:hidden items-center justify-center min-h-12 min-w-12 rounded-xl border border-[#E2E8F0] p-2 text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 shadow-xl max-h-[82vh] overflow-y-auto">
          <div className="mb-3 flex items-center gap-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-2 text-xs font-semibold text-[#047857]">
            <ShieldCheck className="h-4 w-4 text-[#10B981] shrink-0" />
            <span>Files are processed in your browser</span>
          </div>
          <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            All {TOOLS.length} Free Tools
          </p>
          <div className="space-y-1">
            {TOOLS.map((tool) => {
              const style = CATEGORY_STYLES[tool.category];
              const isActive = pathname === tool.href;
              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  onClick={closeMenus}
                  className={`flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors ${
                    isActive ? "bg-[#EFF6FF] text-[#2563EB]" : "hover:bg-[#F8FAFC] text-[#0F172A]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${style.gradient} text-white shadow-sm`}
                  >
                    <ToolIcon icon={tool.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-semibold truncate">
                      {tool.name}
                    </span>
                    <span className="block text-xs text-[#64748B] truncate">
                      {tool.categoryLabel}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex flex-wrap gap-x-4 gap-y-2 px-2 text-xs font-medium text-[#64748B]">
            <Link href="/guides" onClick={closeMenus} className="inline-flex min-h-10 items-center hover:text-[#2563EB]">
              Guides
            </Link>
            <Link href="/about" onClick={closeMenus} className="inline-flex min-h-10 items-center hover:text-[#2563EB]">
              About
            </Link>
            <Link href="/faq" onClick={closeMenus} className="inline-flex min-h-10 items-center hover:text-[#2563EB]">
              FAQ
            </Link>
            <Link href="/privacy-policy" onClick={closeMenus} className="inline-flex min-h-10 items-center hover:text-[#2563EB]">
              Privacy Policy
            </Link>
            <Link href="/terms" onClick={closeMenus} className="inline-flex min-h-10 items-center hover:text-[#2563EB]">
              Terms
            </Link>
            <Link href="/contact" onClick={closeMenus} className="inline-flex min-h-10 items-center hover:text-[#2563EB]">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
