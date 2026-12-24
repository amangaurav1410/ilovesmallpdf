import { ChevronDown } from "lucide-react";
import type { ToolFaq, ToolStep } from "@/lib/tools";

export function HowToSection({
  title,
  steps,
}: {
  title: string;
  steps: ToolStep[];
}) {
  return (
    <section className="no-print mt-12 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-8 shadow-sm shadow-slate-200/40">
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
        {title}
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            id={`step-${index + 1}`}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col scroll-mt-24"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-sm font-bold text-white">
              {index + 1}
            </span>
            <h3 className="mt-3 text-base font-semibold text-[#0F172A]">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FaqSection({
  title = "Frequently Asked Questions",
  faqs,
}: {
  title?: string;
  faqs: ToolFaq[];
}) {
  return (
    <section className="no-print mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-8 shadow-sm shadow-slate-200/40">
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
        {title}
      </h2>
      <div className="mt-5 divide-y divide-[#E2E8F0]">
        {faqs.map((faq, index) => (
          <details key={faq.question} className="group py-2 first:pt-1 last:pb-1" open={index === 0}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
              <span className="text-sm sm:text-base font-semibold text-[#0F172A]">
                {faq.question}
              </span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[#64748B] transition-transform group-open:rotate-180 group-open:text-[#2563EB]"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-2.5 pb-3 text-sm leading-relaxed text-[#475569] pr-2 sm:pr-6">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
