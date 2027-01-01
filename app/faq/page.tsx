import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { BreadcrumbJsonLd, SiteEntityJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "iLoveSmallPDF FAQ — Free PDF & File Tools, No Upload",
  description:
    "What iLoveSmallPDF is, whether it is free, how browser-based privacy works, formats, limits, exam photo sizes, GST invoices and UPI QR codes — answered.",
  path: "/faq",
  keywords: [
    "ilovesmallpdf faq",
    "what is ilovesmallpdf",
    "is ilovesmallpdf free",
    "ilovesmallpdf.in",
  ],
});

interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

interface FaqGroup {
  title: string;
  faqs: Faq[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "About iLoveSmallPDF",
    faqs: [
      {
        question: "What is iLoveSmallPDF?",
        answer:
          "iLoveSmallPDF is a free online PDF and file tools website at ilovesmallpdf.in that lets you merge, compress, edit, split, rotate, sign and convert PDFs, compress videos and images, resize exam photos and signatures to exact KB limits, remove image backgrounds, generate QR codes and create GST invoices — directly in your browser, without uploading your files or creating an account.",
        links: [
          { label: "About iLoveSmallPDF", href: "/about" },
          { label: "All tools", href: "/#tools" },
        ],
      },
      {
        question: "Is iLoveSmallPDF free?",
        answer:
          "Yes. The tools on ilovesmallpdf.in are free to use, with no account required and no watermark added to exports. Practical file-size limits depend on your device and browser memory rather than a paywall.",
      },
      {
        question: "Do I need to create an account or sign in?",
        answer:
          "No. You can open a tool, choose a file from your device, and download the result without registering, signing in, or installing software.",
      },
      {
        question: "Is iLoveSmallPDF affiliated with iLovePDF or Smallpdf?",
        answer:
          "No. iLoveSmallPDF is an independent website operated at ilovesmallpdf.in. It is not affiliated with, sponsored by, or endorsed by iLovePDF or Smallpdf; those names and services belong to their respective owners.",
        links: [{ label: "Disclaimer", href: "/disclaimer" }],
      },
      {
        question: "Who is iLoveSmallPDF built for?",
        answer:
          "It is built especially for students and job applicants in India who face strict photo and PDF upload limits, freelancers and small businesses that need GST invoices and QR codes, and anyone who wants a quick document fix without installing software.",
        links: [{ label: "Guides", href: "/guides" }],
      },
      {
        question: "Does iLoveSmallPDF work on mobile phones?",
        answer:
          "Yes, the site is responsive and includes a mobile bottom tools bar, so the tools work on Android and iPhone browsers as well as Mac and Windows. Very large files and video encoding still work best on devices with enough memory.",
      },
    ],
  },
  {
    title: "Privacy and how file processing works",
    faqs: [
      {
        question: "Are my files uploaded to a server?",
        answer:
          "The tools are designed to process your files in your browser, on your own device, rather than uploading them to our server. That is why there is no upload queue; processing speed depends on your device, browser, and file size.",
        links: [{ label: "Privacy Policy", href: "/privacy-policy" }],
      },
      {
        question: "If files are not uploaded, why does the site make network requests?",
        answer:
          "The page itself, fonts, and scripts must load from the web host, like any website. The AI background remover may download model files on first use, the OCR tool downloads its engine and English/Hindi language data when you run it, and analytics only loads if you accept optional cookies. Those requests load program code; they are not uploads of the file you are processing.",
      },
      {
        question: "Does the background remover send my photo to an AI service?",
        answer:
          "No. The background remover runs its model in your browser; it may download the AI model files on first use, but your photo is processed on your device rather than sent to an AI API.",
        links: [{ label: "AI Background Remover", href: "/background-remover" }],
      },
      {
        question: "What data does iLoveSmallPDF store?",
        answer:
          "Your cookie choice is stored in your browser's local storage, and some tools such as the invoice generator can keep a draft locally on your device. If you accept optional cookies, Google Analytics records visit statistics. The Privacy Policy and Cookie Policy explain this in full.",
        links: [
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Cookie Policy", href: "/cookie-policy" },
        ],
      },
      {
        question: "Can I use iLoveSmallPDF for sensitive documents?",
        answer:
          "The browser-based design means documents such as identity proofs, contracts, and bank statements are processed on your device instead of being uploaded to our server. As with any tool, check the output before submitting it, and avoid using shared or untrusted devices for sensitive files.",
      },
    ],
  },
  {
    title: "PDF tools, formats and limits",
    faqs: [
      {
        question: "What PDF tools does iLoveSmallPDF offer?",
        answer:
          "You can edit existing PDF text, merge, split, and compress PDFs, rotate and crop pages, delete pages, add page numbers and watermarks, sign, protect, unlock, and fill PDF forms, run OCR on scanned PDFs and images in English or Hindi, and convert between PDF, Word, text, JPG, and PNG — all from the tools listed on the homepage.",
        links: [
          { label: "PDF Editor", href: "/pdf-editor" },
          { label: "Merge PDF", href: "/merge-pdf" },
          { label: "Compress PDF", href: "/compress-pdf" },
        ],
      },
      {
        question: "Can I compress a PDF to an exact size like 100KB or 200KB?",
        answer:
          "Yes. The Compress PDF tool has a Target KB mode with 100KB, 200KB, 500KB, and 1MB presets plus a custom target. It retries at different quality levels to fit the target and tells you honestly if it cannot reach it while keeping the file readable.",
        links: [{ label: "Compress PDF to 100KB/200KB", href: "/compress-pdf" }],
      },
      {
        question: "Can I edit existing text inside a PDF?",
        answer:
          "Yes. The PDF Editor detects text blocks and lets you change them, trying to match font family, weight, italic style, size, and colour. Custom embedded fonts may fall back to the closest available family, so check spacing in the exported file.",
        links: [{ label: "PDF Editor", href: "/pdf-editor" }],
      },
      {
        question: "Can I convert a PDF to Word?",
        answer:
          "Yes. The PDF to Word converter extracts the text layer in your browser and builds an editable DOCX file with paragraphs and headings. Scanned PDFs without selectable text need OCR first (see the next question), and complex layouts may differ from the original.",
        links: [{ label: "PDF to Word", href: "/pdf-to-word" }],
      },
      {
        question: "Can I convert a scanned PDF or photo of a page to text?",
        answer:
          "Yes. The OCR PDF tool recognises printed English and Hindi (Devanagari) text from scanned PDFs and JPG/PNG images in your browser, up to 20 pages per run, and gives editable text to copy or download as .txt. It does not create a searchable PDF or preserve layout, and accuracy depends on scan quality — clear printed pages work best, handwriting and faint scans often contain errors, so proofread the result. On first use it downloads the OCR engine and language data; your document is not uploaded.",
        links: [{ label: "OCR PDF", href: "/ocr-pdf" }],
      },
      {
        question: "Which image formats are supported?",
        answer:
          "The image tools work with common formats such as JPG, PNG, and WebP: you can convert between them, compress images to exact KB targets, turn images into a PDF, and turn PDF pages into JPG or PNG images.",
        links: [
          { label: "Image Converter", href: "/image-converter" },
          { label: "Images to PDF", href: "/images-to-pdf" },
          { label: "PDF to JPG", href: "/pdf-to-jpg" },
        ],
      },
      {
        question: "What are the file-size limits?",
        answer:
          "There is no server upload limit because files are processed on your device. The practical limit is your device and browser memory: very large PDFs, images, or videos may be slow or fail on low-memory phones, in which case a desktop browser usually works better.",
      },
      {
        question: "Why did my file fail to process?",
        answer:
          "Common reasons are a corrupted or password-protected PDF, a scanned PDF with no text layer for text-based tools, an unsupported video codec in your browser, or running out of device memory on a very large file. Each tool page lists its honest limits and checks to try.",
      },
      {
        question: "Can I compress a video for WhatsApp?",
        answer:
          "Yes. The Video Compressor shrinks MP4, MOV, and WebM videos where your browser supports the codec, with presets including a WhatsApp-friendly 480p option, and it can trim clips. Encoding happens on your device, so it takes some time for longer videos.",
        links: [{ label: "Video Compressor", href: "/video-compressor" }],
      },
    ],
  },
  {
    title: "Exam photos, GST invoices and UPI QR codes",
    faqs: [
      {
        question: "Can I resize a photo or signature to 20KB or 50KB for an exam form?",
        answer:
          "Yes. The Exam Photo & Signature Resizer has presets and exact-KB targets for common Indian exam requirements, including SSC, UPSC, IBPS, NEET, and JEE, and can add a name and date stamp. Always check the current official notification, because specifications change between exam cycles.",
        links: [
          { label: "Exam Photo & Signature Resizer", href: "/exam-photo-signature-resizer" },
          { label: "Exam guides", href: "/guides" },
        ],
      },
      {
        question: "What size is an SSC signature upload?",
        answer:
          "In recent SSC notices the photograph is captured live at the exam centre and only the signature is uploaded, commonly in the 10KB to 20KB range. Requirements vary by notice, so confirm the exact size and dimensions in the current SSC notification before uploading.",
        links: [{ label: "SSC photo & signature guide", href: "/guides/ssc-photo-signature-size" }],
      },
      {
        question: "Can I create a GST invoice for free?",
        answer:
          "Yes. The Invoice Generator creates GST invoices with HSN/SAC codes, CGST/SGST or IGST, your logo and signature, and exports a print-ready A4 PDF. Check the invoice details against GST Rule 46 requirements and your own tax advice before issuing it.",
        links: [
          { label: "GST Invoice Generator", href: "/invoice-generator" },
          { label: "GST invoice basics guide", href: "/guides/gst-invoice-basics" },
        ],
      },
      {
        question: "Can I make a UPI QR code for my shop?",
        answer:
          "Yes. The UPI QR Code Generator creates a static scan-and-pay QR code for your UPI ID, with fixed or open amount options and a printable poster layout for a shop counter. Test the code with a small payment from another phone before displaying it.",
        links: [{ label: "UPI QR Code Generator", href: "/upi-qr-code-generator" }],
      },
      {
        question: "Is it safe to share a UPI QR code?",
        answer:
          "A UPI QR code only contains your UPI ID and optional amount; sharing it lets people pay you. You never need to enter your UPI PIN to receive money — anyone asking for your PIN to send you a payment is attempting fraud. Check that printed stickers have not been replaced with someone else's code.",
        links: [{ label: "UPI QR safety guide", href: "/guides/upi-qr-safety" }],
      },
      {
        question: "What other QR codes can I create?",
        answer:
          "Besides UPI, the QR Code Generator creates static QR codes for websites, WhatsApp chats, Wi-Fi networks, and contact cards (vCard), downloadable as PNG or SVG. Static codes cannot be edited after printing, so check the details before sharing.",
        links: [{ label: "QR Code Generator", href: "/qr-code-generator" }],
      },
    ],
  },
  {
    title: "Help and contact",
    faqs: [
      {
        question: "The output file does not look right. What should I check?",
        answer:
          "Open the downloaded file and check text spacing, page order, image clarity, and file size before submitting it anywhere. For exam forms, invoices, and official uploads, compare the result against the official requirements; the guides on this site walk through the common checks.",
        links: [{ label: "Guides", href: "/guides" }],
      },
      {
        question: "How do I report a bug or an error in a guide?",
        answer:
          "Use the Contact page or email ilovesmallpdfs@gmail.com with the page name and what went wrong. Please do not email sensitive personal documents when reporting a problem; a description of the file type and size is enough.",
        links: [{ label: "Contact", href: "/contact" }],
      },
      {
        question: "When was iLoveSmallPDF launched?",
        answer:
          "iLoveSmallPDF launched in December 2026 at ilovesmallpdf.in as an independent project, with the aim of making common file tasks available in the browser without an account or file uploads.",
        links: [{ label: "About iLoveSmallPDF", href: "/about" }],
      },
    ],
  },
];

const ALL_FAQS = FAQ_GROUPS.flatMap((group) => group.faqs);

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/faq#faq`,
    name: "iLoveSmallPDF FAQ",
    url: `${SITE_URL}/faq`,
    inLanguage: "en-IN",
    mainEntity: ALL_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <SiteEntityJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12 pb-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          iLoveSmallPDF • ilovesmallpdf.in
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
          iLoveSmallPDF Frequently Asked Questions
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569]">
          <strong className="font-semibold text-[#0F172A]">iLoveSmallPDF</strong> is a free
          online PDF and file tools website at ilovesmallpdf.in that lets you merge,
          compress, edit and convert PDFs, compress videos and images, resize exam photos
          to exact KB limits, generate QR codes and create GST invoices — directly in your
          browser, without uploading your files or creating an account. Answers to common
          questions about the service are below.
        </p>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-14">
        {FAQ_GROUPS.map((group) => (
          <section
            key={group.title}
            className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-8 shadow-sm shadow-slate-200/40"
          >
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
              {group.title}
            </h2>
            <div className="mt-4 divide-y divide-[#E2E8F0]">
              {group.faqs.map((faq) => (
                <details key={faq.question} className="group py-2">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
                    <span className="text-sm sm:text-base font-semibold text-[#0F172A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-[#64748B] transition-transform group-open:rotate-180 group-open:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] pr-2 sm:pr-6">
                    {faq.answer}
                  </p>
                  {faq.links && (
                    <p className="mt-2 pb-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                      {faq.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="text-[#2563EB] hover:underline"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </p>
                  )}
                </details>
              ))}
            </div>
          </section>
        ))}

        <p className="mt-8 text-sm leading-relaxed text-[#475569]">
          Still stuck? See the <Link href="/guides" className="font-semibold text-[#2563EB] hover:underline">guides</Link>,
          read <Link href="/about" className="font-semibold text-[#2563EB] hover:underline">about iLoveSmallPDF</Link>,
          or <Link href="/contact" className="font-semibold text-[#2563EB] hover:underline">contact us</Link>.
        </p>
      </div>
    </>
  );
}
