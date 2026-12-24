import { Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/layout/ContactForm";

export const metadata = buildPageMetadata({
  title: "Contact Us — iLoveSmallPDF",
  description:
    "Get in touch with the iLoveSmallPDF team for feedback, bug reports, feature requests, or advertising inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm shadow-slate-200/40 space-y-5">
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">Contact Us</h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
            Have a bug report, feature idea, or partnership inquiry? We&apos;d love to hear from
            you.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Email</p>
                <a
                  href="mailto:ilovesmallpdfs@gmail.com"
                  className="text-sm text-[#2563EB] hover:underline"
                >
                  ilovesmallpdfs@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#10B981]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Privacy Reminder</p>
                <p className="text-sm text-[#475569]">
                  Never email sensitive personal documents or passwords when reporting a bug.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]">
                <MessageSquare className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Response Time</p>
                <p className="text-sm text-[#475569]">
                  Please allow a few business days for a reply.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm shadow-slate-200/40">
          <h2 className="text-xl font-bold text-[#0F172A] mb-4">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

