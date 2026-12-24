import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata = buildPageMetadata({
  title: "Cookie Policy — iLoveSmallPDF",
  description:
    "How iLoveSmallPDF uses browser storage and cookies: essential storage, invoice drafts, consent-gated Google Analytics, and future ad cookies.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage
      path="/cookie-policy"
      eyebrow="Last updated: 25 December 2026"
      title="Cookie Policy"
      intro="This page explains the cookies and similar browser storage used by iLoveSmallPDF, what they do, and how you can control them."
    >
      <LegalSection title="Essential browser storage">
        <p>
          We store your cookie choice in your browser so the notice does not appear on
          every page. The Invoice Generator can save a draft in local storage on your own
          device so work is not lost on reload; use its Clear Draft control or clear site
          data in your browser to remove it. These features do not send your files or
          invoice contents to our server.
        </p>
      </LegalSection>
      <LegalSection title="Analytics cookies">
        <p>
          Google Analytics 4 cookies (such as <code>_ga</code> and{" "}
          <code>_ga_*</code>) are optional and consent-gated: they are set only after
          you accept optional cookies in the cookie notice, and they help us measure
          visits to tools and guides. If you reject optional cookies, Google Analytics
          does not load. You can withdraw consent at any time by clearing cookies and
          site data in your browser, then choosing Reject when the notice reappears.
        </p>
      </LegalSection>
      <LegalSection title="Advertising cookies">
        <p>
          Advertising is not enabled merely because ad spaces exist in the code. If
          Google AdSense is approved and switched on, Google and its partners may use
          cookies or similar identifiers to serve and measure ads, including ads based on
          prior visits to this or other websites. You can manage personalised advertising
          in{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2563EB] underline">
            Google Ads Settings
          </a>{" "}
          and learn about industry choices at{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2563EB] underline">
            aboutads.info
          </a>
          .
        </p>
        <p>
          Visitors in regions that require a certified consent platform, such as the
          EEA, UK, and Switzerland, should be shown Google&apos;s consent tools before
          personalised advertising is used. The site owner must enable that configuration
          in AdSense before serving personalised ads to those regions.
        </p>
      </LegalSection>
      <LegalSection title="Your choices">
        <p>
          Use the cookie notice to accept or reject optional cookies. You can also block
          or delete cookies and site data in your browser settings. Blocking essential
          storage may cause the notice to reappear and invoice drafts not to persist, but
          the core tools should still open. See also our{" "}
          <Link href="/privacy-policy" className="font-semibold text-[#2563EB] underline">
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
