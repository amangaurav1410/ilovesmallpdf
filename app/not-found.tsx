import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | iLoveSmallPDF",
  description: "This page could not be found. Browse free browser-based PDF, image, QR, and invoice tools instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/pdf-editor", label: "PDF Editor" },
    { href: "/merge-pdf", label: "Merge PDF" },
    { href: "/exam-photo-signature-resizer", label: "Exam Photo Resizer" },
    { href: "/sign-pdf", label: "Sign PDF" },
    { href: "/guides", label: "Guides" },
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wider text-[#2563EB]">404</p>
      <h1 className="mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[#475569]">
        The link may be old or the address may have a typo. Start from the homepage or
        jump straight to a popular tool.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-12 items-center rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-bold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
