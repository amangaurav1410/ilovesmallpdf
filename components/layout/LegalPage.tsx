import Link from "next/link";

export function LegalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <article className="space-y-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-10">
        <div className="space-y-3">
          <span className="inline-block rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
            {eyebrow}
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {title}
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">{intro}</p>
        </div>
        {children}
        <aside className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 text-sm leading-relaxed text-[#334155]">
          <strong>Independent website:</strong> iLoveSmallPDF (ilovesmallpdf.in) is not
          affiliated with, sponsored by, or endorsed by iLovePDF or Smallpdf. Those names
          and marks belong to their respective owners. Questions can be sent through the{" "}
          <Link href="/contact" className="font-semibold text-[#2563EB] underline">
            Contact page
          </Link>
          .
        </aside>
      </article>
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
      <h2 className="text-xl font-bold text-[#0F172A]">{title}</h2>
      {children}
    </section>
  );
}
