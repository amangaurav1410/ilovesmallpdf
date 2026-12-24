import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata = buildPageMetadata({
  title: "Terms of Service — iLoveSmallPDF",
  description:
    "Terms for using iLoveSmallPDF independent browser-based PDF, image, video, QR code, exam photo, and invoice tools.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      path="/terms"
      eyebrow="Effective: 25 December 2026"
      title="Terms of Service"
      intro="By using iLoveSmallPDF (ilovesmallpdf.in), you agree to these terms. If you do not agree, please do not use the website."
    >
      <LegalSection title="1. Operator">
        <p>
          {/* TODO(owner): insert legal operator name, address/city, country, and
              governing-law jurisdiction after taking local advice. */}
          iLoveSmallPDF is operated as an independent project. The operator&apos;s full
          legal identity and jurisdiction are being added here; until then, contact is
          available through the{" "}
          <Link href="/contact" className="font-semibold text-[#2563EB] underline">
            Contact page
          </Link>
          . Nothing in these terms limits rights that cannot lawfully be limited.
        </p>
      </LegalSection>

      <LegalSection title="2. Permitted use">
        <p>
          You may use the tools for personal, educational, and commercial work when you
          own the files or have permission to process them. You must not use the site to
          break the law, infringe another person&apos;s rights, create fraudulent
          documents, impersonate another person or organisation, distribute malware, or
          interfere with the site&apos;s operation or security.
        </p>
      </LegalSection>

      <LegalSection title="3. Your files and backups">
        <p>
          Tools are designed to process files in your browser. You remain responsible for
          backups, for checking exported files, and for confirming that redactions,
          signatures, exam photos, QR codes, invoices, and converted documents are correct
          before relying on or sharing them.
        </p>
      </LegalSection>

      <LegalSection title="4. No professional advice">
        <p>
          Guides and calculators are general information. GST and invoice features are
          formatting utilities, not tax, accounting, legal, or financial advice. Follow
          official exam, government, and tax instructions for your exact situation.
        </p>
      </LegalSection>

      <LegalSection title="5. Intellectual property and trademarks">
        <p>
          The site design, text, and original code are protected by applicable
          intellectual-property laws, subject to licences for open-source components.
          iLoveSmallPDF is independent and is not affiliated with, sponsored by, or
          endorsed by iLovePDF or Smallpdf. Third-party names and marks belong to their
          respective owners and are mentioned only descriptively where necessary.
        </p>
      </LegalSection>

      <LegalSection title="6. Availability and changes">
        <p>
          Tools may change, move, or be withdrawn. Browser support and file limits can
          vary by device. We may update these terms and will revise the effective date
          when we do.
        </p>
      </LegalSection>

      <LegalSection title="7. Disclaimer and liability">
        <p>
          The site is provided on an &quot;as is&quot; and &quot;as available&quot; basis
          without warranties of uninterrupted service, fitness for a particular purpose,
          or acceptance of output by any authority. To the fullest extent permitted by
          law, the operator is not liable for indirect or consequential loss arising from
          use of the site. This does not exclude liability that cannot lawfully be
          excluded.
        </p>
      </LegalSection>

      <LegalSection title="8. Governing law">
        <p>
          The governing law and courts will be specified once the operator identity is
          completed above. Until then, mandatory consumer and data-protection rights in
          your place of residence are not intended to be reduced by these terms.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
