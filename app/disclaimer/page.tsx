import { buildPageMetadata } from "@/lib/seo";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata = buildPageMetadata({
  title: "Disclaimer — iLoveSmallPDF",
  description:
    "Disclaimer for iLoveSmallPDF browser tools, guides, exam photo resizing, GST invoice generation, and third-party trademarks.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      path="/disclaimer"
      eyebrow="Last updated: 25 December 2026"
      title="Disclaimer"
      intro="The tools and guides on iLoveSmallPDF are provided for general information and everyday document tasks. They are not a substitute for official instructions, professional advice, or your own review of the final file."
    >
      <LegalSection title="Check official requirements">
        <p>
          Exam photo dimensions, file-size limits, background rules, GST requirements,
          and upload specifications can change and may differ by organisation, post, or
          cycle. Always follow the current official notification, portal instructions, or
          tax guidance for your situation. A file produced here is not guaranteed to be
          accepted by any authority or third party.
        </p>
      </LegalSection>
      <LegalSection title="No professional advice">
        <p>
          Invoice and GST helpers are formatting utilities, not accounting, tax, legal,
          or financial advice. Consult a qualified professional where the consequences of
          an error matter. Similarly, document editing and redaction tools do not provide
          legal advice about what should be disclosed or withheld.
        </p>
      </LegalSection>
      <LegalSection title="Accuracy and availability">
        <p>
          We aim to keep tools and guides accurate, but browser differences, unusual
          files, and changing third-party rules can produce unexpected results. Keep
          backups of originals and verify exported PDFs, images, QR codes, and invoices
          before submitting, printing, or sharing them. The site may change or become
          unavailable without notice.
        </p>
      </LegalSection>
      <LegalSection title="Third-party names and links">
        <p>
          iLoveSmallPDF is an independent website. It is not affiliated with, sponsored
          by, or endorsed by iLovePDF, Smallpdf, Google, WhatsApp, or any exam authority
          mentioned for descriptive purposes. Third-party names, logos, and trademarks
          belong to their respective owners. External links are provided for convenience;
          we do not control their content.
        </p>
      </LegalSection>
      <LegalSection title="Advertising">
        <p>
          Advertising may appear on the site in future to support operating costs. Ads do
          not change tool results, and an advertisement is not an endorsement of the
          advertiser&apos;s product or service.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
