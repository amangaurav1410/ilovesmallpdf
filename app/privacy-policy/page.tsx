import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata = buildPageMetadata({
  title: "Privacy Policy — iLoveSmallPDF",
  description:
    "How iLoveSmallPDF handles files, browser storage, AI model downloads, consent-gated Google Analytics, cookies, and future advertising.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      path="/privacy-policy"
      eyebrow="Last updated: 1 January 2027"
      title="Privacy Policy"
      intro="iLoveSmallPDF is designed so the files you open in its tools are processed in your browser rather than uploaded to our server. This policy explains that design and the network requests and storage that can still occur."
    >
      <LegalSection title="1. Files you open in the tools">
        <p>
          PDF editing, merging, splitting, compression, PDF/image conversion, OCR of
          scanned PDFs and images, video compression, image resizing, QR generation,
          background removal, and invoice creation are designed to run on your device. We do not ask you to create an
          account and we do not intentionally receive, store, inspect, or sell the files
          you process.
        </p>
        <p>
          Your browser, operating system, extensions, and network provider may still
          create their own logs or copies outside our control. Keep backups and use a
          device you trust for sensitive documents.
        </p>
      </LegalSection>

      <LegalSection title="2. Normal website requests">
        <p>
          Loading any website involves requests for pages, scripts, styles, and fonts.
          Our hosting provider may process standard technical information such as IP
          address, browser type, requested URL, and time in server logs for security and
          reliability. The exact retention period depends on the hosting configuration
          chosen by the site operator.
        </p>
      </LegalSection>

      <LegalSection title="3. AI model and OCR engine downloads">
        <p>
          The Background Remover uses the @imgly/background-removal library. On first use,
          your browser may download WebAssembly and ONNX model files from the library or
          content-delivery source configured by that package, then cache them locally.
          The image you select is designed to be processed on your device and is not sent
          to an external AI API by the tool.
        </p>
        <p>
          The OCR PDF tool uses the tesseract.js library. When you press Run OCR, your
          browser downloads the OCR worker script and WebAssembly core, plus the English
          and/or Hindi language data you selected, from the jsDelivr content-delivery
          network, and caches the language data in your browser for later runs. The
          scanned PDF or image you select is rendered and recognised on your device and
          is not uploaded to us or to the content-delivery network; as with any download,
          that network can see standard request information such as your IP address.
        </p>
      </LegalSection>

      <LegalSection title="4. Browser storage">
        <p>
          The cookie notice stores your choice locally. The Invoice Generator can save a
          draft, including business details you type, in local storage on your device.
          The OCR tool caches downloaded language data, and the Background Remover may
          cache model files, in your browser storage.
          Clear the draft in the tool or clear site data in your browser to remove it.
          Anyone with access to your unlocked browser profile may be able to see a saved
          draft.
        </p>
      </LegalSection>

      <LegalSection title="5. Analytics">
        <p>
          We use Google Analytics 4 to understand which tools and guides are visited so
          we can improve them. Analytics is consent-gated: the Google Analytics script
          and its cookies load only after you accept optional cookies in the cookie
          notice. If you reject optional cookies, analytics does not load.
        </p>
        <p>
          When enabled, Google Analytics may collect information such as pages visited,
          approximate location derived from IP address, device and browser type, and
          referral source. It does not receive the files you process in the tools, which
          are designed to stay in your browser. Google processes this data under its own
          privacy policy; you can also use Google&apos;s Analytics opt-out browser
          add-on or clear cookies/site data in your browser to withdraw consent.
        </p>
      </LegalSection>

      <LegalSection title="6. Cookies and advertising">
        <p>
          Advertising code is disabled by default and should only be enabled after
          AdSense approval and configuration with a real publisher ID. If Google AdSense
          is enabled, third-party vendors, including Google, may use cookies to serve ads
          based on prior visits to this or other websites. Google&apos;s advertising
          cookies enable Google and its partners to serve ads based on those visits.
        </p>
        <p>
          You can opt out of personalised advertising through{" "}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2563EB] underline">
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2563EB] underline">
            aboutads.info
          </a>
          . See our{" "}
          <Link href="/cookie-policy" className="font-semibold text-[#2563EB] underline">
            Cookie Policy
          </Link>{" "}
          for choices and regional consent notes.
        </p>
      </LegalSection>

      <LegalSection title="7. Contact messages">
        <p>
          The contact form opens your own email app addressed to
          ilovesmallpdfs@gmail.com; it does not upload a message to a form database. If
          you send an email, we receive the address and contents you choose to include.
          Do not attach sensitive identity, financial, or password information to a bug
          report.
        </p>
      </LegalSection>

      <LegalSection title="8. Children">
        <p>
          The site is a general utility and is not directed at children. We do not
          knowingly collect personal information from children through accounts, because
          the tools do not require accounts.
        </p>
      </LegalSection>

      <LegalSection title="9. Changes and contact">
        <p>
          We may update this policy when tools, hosting, analytics, or advertising change.
          The date at the top will be revised. Questions can be sent through the{" "}
          <Link href="/contact" className="font-semibold text-[#2563EB] underline">
            Contact page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
