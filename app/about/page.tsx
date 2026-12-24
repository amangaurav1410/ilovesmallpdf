import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata = buildPageMetadata({
  title: "About iLoveSmallPDF — Independent Browser-Based Tools",
  description:
    "About iLoveSmallPDF, an independent website offering browser-based PDF, video, image, QR code, exam photo, and GST invoice tools.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <LegalPage
      path="/about"
      eyebrow="Independent project • Launched December 2026"
      title="About iLoveSmallPDF"
      intro="iLoveSmallPDF is an independent website for everyday document tasks: editing and organising PDFs, compressing videos, resizing exam photos, removing image backgrounds, creating QR codes, and preparing GST invoices. It launched in December 2026 with a simple aim — make common file tasks available in the browser without requiring an account."
    >
      <LegalSection title="Why browser-based tools?">
        <p>
          Many online utilities ask users to upload identity documents, contracts, bank
          statements, or family photos before anything can happen. Our tools are designed
          to process files on the user&apos;s own device instead of sending them to our
          server. That design also removes upload queues, although speed still depends on
          the device, browser, and file size.
        </p>
        <p>
          Browser-based does not mean the page never makes network requests. The site
          itself, fonts, and scripts must load; the background remover may download AI
          model files on first use; and advertising, if enabled in future, may use
          cookies. The <Link href="/privacy-policy" className="font-semibold text-[#2563EB] underline">Privacy Policy</Link>{" "}
          explains those exceptions in plain language.
        </p>
      </LegalSection>

      <LegalSection title="Who it is for">
        <p>
          The tools are built especially for students and job applicants in India who
          face strict photo and PDF upload limits, freelancers and small businesses that
          need invoices and QR codes, and anyone who wants a quick document fix without
          installing software. Guides on the site explain the surrounding tasks — for
          example preparing an exam photo or checking a GST invoice — rather than only
          describing buttons.
        </p>
      </LegalSection>

      <LegalSection title="How the tools work">
        <p>
          The site uses established browser technologies and open-source libraries,
          including PDF.js and pdf-lib for PDF work, Canvas and MediaRecorder for media,
          and WebAssembly/ONNX for background removal. Each tool page lists honest limits,
          such as scanned PDFs without selectable text, browser-dependent video formats,
          and the need to check official exam or tax rules before submitting anything.
        </p>
      </LegalSection>

      <LegalSection title="Operator and contact">
        <p>
          {/* TODO(owner): replace this paragraph with the operator's legal name,
              city/country, and a monitored business email before applying for AdSense. */}
          The site is operated as an independent project. The operator&apos;s full legal
          name and location are being added to this page; until then, please use the{" "}
          <Link href="/contact" className="font-semibold text-[#2563EB] underline">
            Contact page
          </Link>{" "}
          or ilovesmallpdfs@gmail.com for corrections, bug reports, and business enquiries.
          Please do not email sensitive personal documents when reporting a problem.
        </p>
      </LegalSection>

      <LegalSection title="Corrections and updates">
        <p>
          Exam specifications, tax rules, and browser behaviour change. Guides carry a
          publication/update date and remind readers to check the official source. If you
          spot an error, tell us which page and what changed so it can be corrected.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
