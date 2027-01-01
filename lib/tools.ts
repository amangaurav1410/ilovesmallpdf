export type ToolCategory = "pdf" | "image" | "video" | "business";

export type ToolIconKey =
  | "file-pen"
  | "layers"
  | "image-up"
  | "qr-code"
  | "wand"
  | "minimize"
  | "receipt"
  | "video";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolStep {
  title: string;
  description: string;
}

export interface ToolSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ToolNextStep {
  href: string;
  label: string;
  description: string;
}

export interface ToolDefinition {
  id: string;
  name: string;
  shortName: string;
  href: string;
  category: ToolCategory;
  categoryLabel: string;
  icon: ToolIconKey;
  tagline: string;
  seoIntro: string;
  highlights: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  badge?: string;
  howToTitle: string;
  howToSteps: ToolStep[];
  faqs: ToolFaq[];
  sections?: ToolSection[];
  nextSteps?: ToolNextStep[];
  relatedIds: string[];
}

export const CATEGORY_STYLES: Record<
  ToolCategory,
  {
    bg: string;
    gradient: string;
    text: string;
    border: string;
    hoverBorder: string;
    pillBg: string;
    pillText: string;
    accentBar: string;
  }
> = {
  pdf: {
    bg: "bg-[#FFF1F2]",
    gradient: "from-[#F43F5E] to-[#E11D48]",
    text: "text-[#E11D48]",
    border: "border-[#FECDD3]",
    hoverBorder: "hover:border-[#FB7185]",
    pillBg: "bg-[#FFF1F2]",
    pillText: "text-[#BE123C]",
    accentBar: "from-[#F43F5E] via-[#EC4899] to-[#FB7185]",
  },
  image: {
    bg: "bg-[#F5F3FF]",
    gradient: "from-[#8B5CF6] to-[#6D28D9]",
    text: "text-[#7C3AED]",
    border: "border-[#DDD6FE]",
    hoverBorder: "hover:border-[#A78BFA]",
    pillBg: "bg-[#F5F3FF]",
    pillText: "text-[#6D28D9]",
    accentBar: "from-[#7C3AED] via-[#A855F7] to-[#6366F1]",
  },
  video: {
    bg: "bg-[#ECFEFF]",
    gradient: "from-[#06B6D4] to-[#0284C7]",
    text: "text-[#0891B2]",
    border: "border-[#A5F3FC]",
    hoverBorder: "hover:border-[#22D3EE]",
    pillBg: "bg-[#ECFEFF]",
    pillText: "text-[#0E7490]",
    accentBar: "from-[#06B6D4] via-[#0EA5E9] to-[#2563EB]",
  },
  business: {
    bg: "bg-[#FFFBEB]",
    gradient: "from-[#F59E0B] to-[#EA580C]",
    text: "text-[#D97706]",
    border: "border-[#FDE68A]",
    hoverBorder: "hover:border-[#FBBF24]",
    pillBg: "bg-[#FFFBEB]",
    pillText: "text-[#B45309]",
    accentBar: "from-[#F59E0B] via-[#FB923C] to-[#EA580C]",
  },
};

export const TOOLS: ToolDefinition[] = [
  {
    id: "pdf-editor",
    name: "PDF Editor (Edit Existing Text)",
    shortName: "Edit PDF",
    href: "/pdf-editor",
    category: "pdf",
    categoryLabel: "PDF Tools",
    icon: "file-pen",
    tagline:
      "Click & edit existing PDF text in matched font, color & size — plus sign, highlight, redact & rotate.",
    seoIntro:
      "Edit text directly inside existing PDF documents without converting to Word or uploading private files to cloud servers. Click any detected text line to replace words in a matching font family, weight, italic style, size, and sampled background color — then add signatures, stamps, highlights, and whiteout redactions.",
    highlights: [
      "Inline editing of existing PDF text with auto-matched font, bold/italic & color",
      "Auto-sampled background fill for seamless text replacement",
      "Freehand signature pen, image stamps & resizable boxes",
      "Page rotation, highlights (4 colors), undo/redo & keyboard shortcuts",
    ],
    metaTitle:
      "Free PDF Editor Online — Edit Existing Text | iLoveSmallPDF",
    metaDescription:
      "Edit existing PDF text inline with a close font match, then sign, highlight, redact, rotate and stamp images — processing stays in your browser.",
    keywords: [
      "edit text in pdf online free",
      "edit pdf matched font",
      "free pdf editor no upload",
      "modify existing pdf text",
      "sign pdf online free",
      "redact pdf in browser",
      "edit pdf on mobile free",
      "fill and sign pdf form online",
      "pdf editor without watermark no sign up",
    ],
    badge: "Upgraded",
    howToTitle: "How to Edit Existing Text in a PDF",
    howToSteps: [
      {
        title: "Upload your PDF locally",
        description:
          "Drop any PDF into the editor. PDF.js renders each page and detects existing text lines, font styles, and colors inside your browser.",
      },
      {
        title: "Click any text to edit in place",
        description:
          "Select Edit Text mode and click any highlighted text block. Replace the text while keeping the matched font family, bold/italic weight, size, and sampled background color.",
      },
      {
        title: "Sign, highlight, stamp & rotate",
        description:
          "Switch tools to draw signatures, add new text, highlight in 4 colors, whiteout sensitive numbers, stamp PNG/JPG seals, or resize/move elements.",
      },
      {
        title: "Export your updated PDF",
        description:
          "Click Download Edited PDF to embed every text replacement, annotation, and page rotation directly into the original PDF bytes via pdf-lib.",
      },
    ],
    faqs: [
      {
        question: "Can I edit existing text in my PDF using the matched font?",
        answer:
          "Yes. Our Edit Text mode reads PDF.js font metadata (Sans/Helvetica, Serif/Times, Monospace/Courier, Bold/Italic weight, and font size) and samples both text and background colors from the canvas so replacements blend cleanly into your document. Proprietary custom embedded fonts automatically fall back to the closest standard PDF font family.",
      },
      {
        question: "Are my confidential PDFs uploaded to any server?",
        answer:
          "The editor is designed to run PDF rendering, text detection, color sampling, and export run client-side in your browser using PDF.js and pdf-lib. Your contracts, invoices, bank statements, and IDs are processed on your device.",
      },
      {
        question: "Can I change the color, font size, or boldness of edited text?",
        answer:
          "Yes. In the inline text editor popover you can fine-tune font family (Sans, Serif, Mono), size, Bold, Italic, ink color, and background cover color before applying.",
      },
      {
        question: "Does it support resizing stamps and rotating pages?",
        answer:
          "Yes. Select any stamped image, whiteout box, or highlight rectangle and drag its bottom-right corner handle to resize. Use the Rotate button in the toolbar to rotate the current page 90° — preserved on export.",
      },
      {
        question: "Can I fill a PDF form that has no fillable fields?",
        answer:
          "Yes. Use Add Text to type into the blank spaces, the signature pen to sign, and image stamps for a seal or photo. Check alignment at full zoom before submitting, especially on a phone screen.",
      },
      {
        question: "Can I edit a scanned PDF?",
        answer:
          "A scan has no selectable text, so existing words cannot be edited in place. You can still whiteout an area and add corrected text over it, sign, and stamp. To turn the scan's words into editable text, use the OCR PDF tool (English and Hindi) and proofread the result.",
      },
      {
        question: "Are exported PDFs watermark-free?",
        answer:
          "Exports do not add a watermark and no account is required. Very large PDFs still depend on device memory.",
      },
    ],
    sections: [
      {
        heading: "Edit a PDF on mobile without installing an app",
        paragraphs: [
          "Open this page in your phone browser, select the PDF, and tap a text line to correct a name, date, amount, or address in place. Add Text fills blank fields on forms that were never made fillable, the signature pen signs agreements and declarations, and whiteout covers a wrong entry before you write the correction. Download the edited copy and open it once to check every change landed where you intended — small screens make precise placement harder.",
        ],
      },
      {
        heading: "Fill, sign, and correct forms in one pass",
        paragraphs: [
          "Many Indian application, bank, and office forms arrive as flat PDFs with no fillable fields. Instead of printing, handwriting, and rescanning, type into the blanks with Add Text, sign with the pen tool, stamp a seal or photo if required, and export one clean PDF. If the form must also fit an upload size limit, compress the signed copy afterwards and re-check that the signature stays legible.",
        ],
        bullets: [
          "Correct existing text with a close font, size, and colour match",
          "Add text into blank form fields, then sign in the same session",
          "Whiteout mistakes or sensitive numbers before sharing (verify the export; whiteout covers visually)",
          "Rotate a sideways page without leaving the editor",
        ],
      },
    ],
    nextSteps: [
      { href: "/pdf-to-word", label: "Convert the PDF to editable Word", description: "when you need to rewrite the text rather than patch it." },
      { href: "/compress-pdf", label: "Compress the signed PDF to 100KB/200KB", description: "when the filled form must fit a portal size limit." },
      { href: "/sign-pdf", label: "Sign the PDF with a drawn signature", description: "the dedicated signing page with the pen tool ready." },
      { href: "/rotate-pdf", label: "Rotate sideways pages first", description: "so the form opens upright before you fill it." },
    ],
    relatedIds: ["pdf-to-word", "merge-split-compress-pdf", "pdf-image-converter"],
  },
  {
    id: "video-compressor",
    name: "Video Compressor",
    shortName: "Compress Video",
    href: "/video-compressor",
    category: "video",
    categoryLabel: "Video Tools",
    icon: "video",
    tagline:
      "Shrink MP4, MOV & WebM videos for WhatsApp, email & web — trim clips in your browser.",
    seoIntro:
      "Compress large phone videos, screen recordings, and camera clips directly in your browser. Choose WhatsApp (480p), Balanced (720p), HD (1080p), or custom bitrate/FPS, optionally trim start and end times, keep or mute audio, and compare original vs. compressed size before downloading.",
    highlights: [
      "browser-side hardware-accelerated compression — no upload wait",
      "WhatsApp (480p), Balanced (720p), HD (1080p) & custom bitrate presets",
      "Built-in video trimmer and mute-audio toggle for extra savings",
      "Side-by-side before/after player with size and percentage saved",
    ],
    metaTitle:
      "Free Video Compressor for WhatsApp & Email | iLoveSmallPDF",
    metaDescription:
      "Compress MP4, MOV and WebM videos in your browser with WhatsApp, Discord and email presets, custom bitrate, audio toggle and clip trimming.",
    keywords: [
      "video compressor online free",
      "compress mp4 no upload",
      "shrink video for whatsapp",
      "browser video compressor",
      "reduce video file size free",
      "compress mov to smaller size",
    ],
    badge: "New",
    howToTitle: "How to Compress a Video Without Uploading",
    howToSteps: [
      {
        title: "Choose your video file",
        description:
          "Drop an MP4, WebM, or MOV video. It opens locally inside your browser and displays duration, resolution, and original file size.",
      },
      {
        title: "Pick a compression preset",
        description:
          "Select WhatsApp / Small (480p), Balanced (720p), HD Crisp (1080p), or tune resolution, FPS, video bitrate, and audio mute manually.",
      },
      {
        title: "Optional: trim start & end",
        description:
          "Cut extra seconds from the start or end of your clip to shrink the final file size even further in a single pass.",
      },
      {
        title: "Compress & download",
        description:
          "Click Compress Video. Your browser encodes the smaller video locally while showing live progress, then lets you preview and save it right away.",
      },
    ],
    faqs: [
      {
        question: "How can this compress videos without uploading them to a server?",
        answer:
          "It uses your browser's native HTML5 Canvas, Web Audio, and hardware-accelerated MediaRecorder engine to re-encode frames at a lower resolution, frame rate, and bitrate on your device.",
      },
      {
        question: "Which output video format will I get?",
        answer:
          "It automatically selects MP4 (H.264) when your browser supports native MP4 recording (such as modern Safari and Chromium builds), and otherwise uses compact WebM (VP9/VP8), which is supported by many modern browsers and messaging apps; check playback on the recipient device.",
      },
      {
        question: "Is audio preserved during compression?",
        answer:
          "Yes. Keep Audio is turned on by default. You can also toggle Mute Audio if you're sharing a silent clip or product loop and want even smaller file sizes.",
      },
      {
        question: "Why does compression play through in roughly real time?",
        answer:
          "Encoding uses the browser MediaRecorder engine alongside playback, with no server queue. Keep the browser tab open while it finishes.",
      },
      {
        question: "Is there a file size limit for video compression?",
        answer:
          "There is no account-based server limit because files are processed in your browser. Very large 4K videos work best on desktop browsers with enough free memory.",
      },
    ],
    relatedIds: ["image-optimizer", "background-remover", "merge-split-compress-pdf"],
  },
  {
    id: "merge-split-compress-pdf",
    name: "Merge, Split & Compress PDF",
    shortName: "Merge / Split / Compress",
    href: "/merge-split-compress-pdf",
    category: "pdf",
    categoryLabel: "PDF Tools",
    icon: "layers",
    tagline:
      "Combine PDFs with thumbnail previews, extract ranges to ZIP, or compress with grayscale option.",
    seoIntro:
      "Manage multi-page PDF documents quickly and privately. Preview and reorder PDFs visually before merging, extract custom page ranges or split every page into a ZIP archive, and shrink heavy scans using custom scale, JPEG quality, and optional grayscale compression.",
    highlights: [
      "Visual first-page thumbnails on Merge queue with drag & arrow reorder",
      "Extract chosen page ranges (1-3, 5) or burst all pages into a ZIP",
      "Light, Recommended, Extreme & Custom compression sliders",
      "Optional Grayscale mode for extra 25–40% savings on scanned PDFs",
    ],
    metaTitle:
      "Merge, Split & Compress PDF Online Free | iLoveSmallPDF",
    metaDescription:
      "Merge PDFs with thumbnail previews, split pages or extract ranges to ZIP, and compress PDFs with custom quality and grayscale — in your browser.",
    keywords: [
      "merge pdf online free",
      "split pdf pages",
      "compress pdf size",
      "reduce pdf size under 500kb",
      "grayscale pdf compressor",
      "combine pdf privately",
    ],
    howToTitle: "How to Merge, Split, or Compress PDFs",
    howToSteps: [
      {
        title: "Choose your PDF mode",
        description:
          "Switch seamlessly between Merge, Split, and Compress tabs depending on the task you need to finish.",
      },
      {
        title: "Upload your PDF file(s)",
        description:
          "Merge displays live page counts and first-page thumbnails so you can check documents before merging. Drag or tap arrows to set chosen order.",
      },
      {
        title: "Fine-tune ranges or compression",
        description:
          "Enter page ranges like 1-3, 5 or split all pages to ZIP. For compression, pick a preset or dial custom scale, quality, and Grayscale mode.",
      },
      {
        title: "Download immediately",
        description:
          "Save your finished PDF or ZIP right away with live Original vs. Compressed size and percentage saved metrics.",
      },
    ],
    faqs: [
      {
        question: "How much smaller does Grayscale mode make a PDF?",
        answer:
          "For scanned contracts, forms, and study notes, enabling Grayscale removes unnecessary color channels and can reduce file size further, although the saving varies and readability should be checked.",
      },
      {
        question: "Is there a limit on how many PDFs I can merge?",
        answer:
          "There is no account-based cap, but browser memory is the practical limit. Large scans may need smaller batches, especially on phones.",
      },
      {
        question: "When I split every page into separate PDFs, can I download them all at once?",
        answer:
          "Yes. Download individual pages directly or click Download All as ZIP to save everything cleanly in one archive.",
      },
      {
        question: "Will merging preserve original fonts and page dimensions?",
        answer:
          "Yes. Merge copies native PDF page objects directly with pdf-lib, preserving page content and dimensions in most cases; bookmarks, form fields, and signatures should be checked.",
      },
      {
        question: "What page range syntax is supported?",
        answer:
          "Enter single pages and hyphenated ranges separated by commas — for example: 1-3, 5, 8-12.",
      },
    ],
    relatedIds: ["pdf-editor", "pdf-image-converter", "video-compressor"],
  },
  {
    id: "pdf-image-converter",
    name: "PDF ↔ Image Converter",
    shortName: "PDF ↔ JPG/PNG",
    href: "/pdf-image-converter",
    category: "pdf",
    categoryLabel: "PDF Tools",
    icon: "image-up",
    tagline:
      "Turn JPG/PNG/WebP photos into A4/Letter PDFs, or export selected PDF page ranges to JPG/PNG.",
    seoIntro:
      "Convert between image sets and PDF documents right inside your browser. Combine photos, receipts, and scans into crisp printable PDFs with grayscale/margin options, or render chosen page ranges from a PDF as high-resolution JPG or PNG images ready for slides and ZIP downloads.",
    highlights: [
      "JPG, PNG & WebP mixed batch upload with drag-and-drop thumbnail reorder",
      "A4, Letter, or Fit-Image pages with Portrait/Landscape & custom margins",
      "Optional Grayscale filter for clean black-and-white document scans",
      "Page range selector on PDF to JPG/PNG with up to 3× ultra-crisp scale",
    ],
    metaTitle:
      "Images to PDF & PDF to JPG Converter Free | iLoveSmallPDF",
    metaDescription:
      "Convert JPG, PNG and WebP images into A4 or Letter PDFs, or export PDF pages as sharp JPG/PNG images and ZIP archives in your browser.",
    keywords: [
      "images to pdf",
      "jpg to pdf converter",
      "pdf to jpg",
      "pdf to png online free",
      "convert pdf pages to zip",
      "webp to pdf",
    ],
    howToTitle: "How to Convert Between Images and PDF",
    howToSteps: [
      {
        title: "Pick conversion direction",
        description:
          "Select Images to PDF to bundle photos into a document, or PDF to JPG / PNG to render pages into shareable images.",
      },
      {
        title: "Add & organize files",
        description:
          "Upload JPG, PNG, or WebP images and reorder them visually, or select a PDF and optionally specify a page range like 1-4, 7.",
      },
      {
        title: "Adjust page or export settings",
        description:
          "Choose A4, Letter, or Fit Image, margins, orientation, and Grayscale mode for PDFs — or format, render scale (up to 3×), and JPG quality.",
      },
      {
        title: "Download single files or ZIP",
        description:
          "Save your compiled PDF immediately, or grab converted images individually or bundled together in a ZIP file.",
      },
    ],
    faqs: [
      {
        question: "Can I convert only specific pages of a large PDF to JPG?",
        answer:
          "Yes. Leave the Page Range field blank to convert every page, or type a range such as 1-3, 6 to render only the pages you need.",
      },
      {
        question: "Which image formats are supported when creating a PDF?",
        answer:
          "JPG/JPEG, PNG, and WebP are all supported and can be mixed freely in a single batch.",
      },
      {
        question: "What does Fit Image mode do?",
        answer:
          "Fit Image sizes each PDF page to match the dimensions and aspect ratio of the photo, eliminating white borders on screenshots and wide graphics.",
      },
      {
        question: "Are the exported JPG/PNG images sharp enough for printing?",
        answer:
          "Often. Set Render Scale to 2× or 3× for sharper output, then check the downloaded image at the size you will use it.",
      },
      {
        question: "Do my scanned documents stay private?",
        answer:
          "All rendering and PDF packaging happen inside your browser.",
      },
    ],
    sections: [
      {
        heading: "Which direction do you need: photo to PDF, or PDF to photo?",
        paragraphs: [
          "Choose Images to PDF when a form, office, or client wants one document instead of loose photos — certificates, marksheet copies, receipts, and handwritten notes become a single A4 or Letter PDF in reading order. Choose PDF to JPG/PNG when the other side wants pictures: a page for a slide, a notice to share on WhatsApp, or an image upload field that rejects PDFs. The dedicated JPG to PDF and PDF to JPG pages open this same converter in the direction you picked, with guidance for that task.",
        ],
      },
    ],
    nextSteps: [
      { href: "/images-to-pdf", label: "Convert JPG/PNG photos to one PDF", description: "for certificate and document uploads." },
      { href: "/pdf-to-jpg", label: "Convert PDF pages to JPG/PNG images", description: "for slides, chats, and image-only upload fields." },
      { href: "/compress-pdf", label: "Compress the combined PDF to 100KB/200KB", description: "if the photo PDF exceeds the portal limit." },
    ],
    relatedIds: ["merge-split-compress-pdf", "pdf-editor", "image-optimizer"],
  },
  {
    id: "qr-code-generator",
    name: "QR Code Generator",
    shortName: "QR Generator",
    href: "/qr-code-generator",
    category: "business",
    categoryLabel: "Business & Utility Tools",
    icon: "qr-code",
    tagline:
      "Create static QR codes for URLs, Wi-Fi, vCard, UPI, WhatsApp & Email with frames & logos.",
    seoIntro:
      "Generate static QR codes without a redirect expiry date for websites, Wi-Fi login, vCard contacts, Indian UPI payments, WhatsApp direct chats, and pre-filled emails. Apply curated brand color themes, add a custom center logo, include a 'SCAN ME' frame banner, and export high-resolution 1024px PNG or print-ready SVG vectors.",
    highlights: [
      "6 QR types: URL/Text, Wi-Fi, vCard, UPI Pay, WhatsApp & Email",
      "Curated color palettes + custom foreground/background pickers",
      "Optional center logo upload (auto-sets high H error correction)",
      "Customizable bottom frame label (e.g. SCAN ME / PAY WITH UPI)",
    ],
    metaTitle:
      "Free UPI & WhatsApp QR Code Generator | iLoveSmallPDF",
    metaDescription:
      "Generate static QR codes for UPI payments, WhatsApp, URLs, Wi-Fi and vCards. Add a logo and frame, then download crisp PNG or SVG files.",
    keywords: [
      "free qr code generator",
      "upi qr code generator with logo",
      "whatsapp qr code maker",
      "wifi qr code generator",
      "static qr code no expiration",
      "vcard qr code svg",
    ],
    howToTitle: "How to Create a Branded Static QR Code",
    howToSteps: [
      {
        title: "Choose your QR code type",
        description:
          "Pick URL/Text, Wi-Fi, vCard, UPI Payment, WhatsApp Chat, or Email from the clean tabbed editor.",
      },
      {
        title: "Enter your content",
        description:
          "Type your link, UPI ID, phone number, or Wi-Fi credentials. Your QR preview updates right away as you type.",
      },
      {
        title: "Style with themes, logo & frame",
        description:
          "Select a color theme, upload an optional center logo, and toggle a crisp bottom frame banner like SCAN ME or PAY WITH UPI.",
      },
      {
        title: "Download PNG or SVG vector",
        description:
          "Export a sharp 1024px PNG for digital sharing or a scalable SVG vector ideal for menus, standees, and business cards.",
      },
    ],
    faqs: [
      {
        question: "Do these QR codes expire or show ads when scanned?",
        answer:
          "Static QR codes encode the data you enter directly, without a shortener redirect or expiry date set by us. They stop being useful if the destination or payment details change.",
      },
      {
        question: "Do UPI QR codes work on Google Pay, PhonePe, Paytm & BHIM?",
        answer:
          "Yes. Our UPI tab creates standard NPCI upi://pay URIs in the standard upi://pay format used by major UPI apps in India; test the exported code before sharing.",
      },
      {
        question: "How does the WhatsApp QR code work?",
        answer:
          "Enter a phone number with country code (e.g. 919876543210) and an optional pre-filled message. Scanning opens a WhatsApp chat immediately.",
      },
      {
        question: "Should I pick PNG or SVG for printing?",
        answer:
          "Download SVG for print shops (posters, standees, packaging) because vector graphics scale cleanly to any size. PNG is ideal for WhatsApp, PDFs, and social media.",
      },
      {
        question: "Is it safe to share a UPI QR code publicly?",
        answer:
          "A UPI QR only contains your UPI ID, payee name, and optional amount/note — anyone scanning it can pay you, not withdraw from you. Still, test the exported code and confirm the payee name shown in the payment app, check printed codes for replacement stickers, and never enter your UPI PIN to receive money: receiving never needs a PIN.",
      },
      {
        question: "Should a shop UPI QR have a fixed amount?",
        answer:
          "Leave the amount blank for a counter code where every bill differs, so the payer enters the amount. Use a fixed amount for a single product, fee, or donation where the sum never changes, and label it clearly beside the code.",
      },
      {
        question: "Are my passwords, contacts, or UPI IDs stored?",
        answer:
          "No. Everything is generated purely inside your browser memory with no need to send the QR contents to our server.",
      },
    ],
    nextSteps: [
      { href: "/upi-qr-code-generator", label: "Make a UPI QR code for your shop counter", description: "a dedicated page with poster and fixed-amount guidance." },
      { href: "/invoice-generator", label: "Create a GST invoice to share with the QR", description: "so customers get a bill and a payment code together." },
    ],
    relatedIds: ["upi-qr-code-generator", "invoice-generator", "image-optimizer"],
  },
  {
    id: "background-remover",
    name: "AI Background Remover",
    shortName: "BG Remover",
    href: "/background-remover",
    category: "image",
    categoryLabel: "Image & AI Tools",
    icon: "wand",
    tagline:
      "Remove backgrounds via browser WASM AI — swap solid colors, studio gradients & crop ratios.",
    seoIntro:
      "Remove backgrounds from portraits, sneakers, ecommerce products, and logos using WebAssembly ONNX AI directly inside your browser. Compare results with an interactive slider, apply solid colors or designer gradients, crop to Square or Passport ratios, copy straight to clipboard, or download full-resolution PNGs.",
    highlights: [
      "No file is sent to an AI API — runs @imgly/background-removal via local WASM/ONNX",
      "Solid colors, studio presets & designer gradient backgrounds",
      "Export aspect ratios: Original, Square (1:1) & Passport (3.5×4.5)",
      "One-click Copy PNG to Clipboard & full-resolution download",
    ],
    metaTitle:
      "Remove Photo Background Free — White BG | iLoveSmallPDF",
    metaDescription:
      "Remove image backgrounds in your browser with on-device AI. Add solid colours or studio gradients and export square or passport-size PNGs.",
    keywords: [
      "free background remover",
      "remove bg online free no upload",
      "ai background remover browser",
      "passport photo white background maker",
      "transparent png generator",
      "passport photo background change to white",
      "signature background remover",
      "remove background from photo no watermark",
    ],
    badge: "AI",
    howToTitle: "How to Remove Photo Backgrounds with Local AI",
    howToSteps: [
      {
        title: "Upload any portrait or product photo",
        description:
          "Drop a JPG, PNG, or WebP image. Your image is processed on your device; only the AI model files may be downloaded first.",
      },
      {
        title: "Run Fast or Balanced HD model",
        description:
          "The first run caches the lightweight ONNX model inside your browser so future removals start much faster.",
      },
      {
        title: "Compare & customize background",
        description:
          "Drag the before/after slider, pick transparent, solid colors, or studio gradients, and select Original, Square, or Passport export framing.",
      },
      {
        title: "Copy or download PNG",
        description:
          "Copy the finished cutout directly to your clipboard or save a crisp full-resolution PNG right away.",
      },
    ],
    faqs: [
      {
        question: "Are my photos sent to an external AI API?",
        answer:
          "No. Inference runs entirely inside your browser via WebAssembly/ONNX. Your portraits and product shots are processed on your device.",
      },
      {
        question: "Can I add a gradient or solid white background for e-commerce and IDs?",
        answer:
          "Yes. Choose Transparent, solid White/Black/Cobalt/Studio colors, custom hex color, or multi-stop studio gradients before downloading.",
      },
      {
        question: "Why does the first run download a model file?",
        answer:
          "Your browser downloads segmentation model files on first use and may cache them locally for later photos. The selected image is processed on your device.",
      },
      {
        question: "Can I resize the finished passport photo under 50KB right after?",
        answer:
          "Yes! Save your white-background PNG, then open our Exam Photo & Signature Resizer to compress it under 20KB, 50KB, or 100KB.",
      },
      {
        question: "Are downloads full resolution without watermarks?",
        answer:
          "Exports do not add a watermark and no login is required. Result quality depends on the source image and device.",
      },
    ],
    sections: [
      {
        heading: "Passport and exam photo: change the background to white",
        paragraphs: [
          "Exam and ID photos usually demand a plain white or light background, and a home photo against a wall, curtain, or outdoor scene is a common rejection reason. Remove the background here, choose solid white and the Passport (3.5×4.5) framing, download the PNG, then resize it to the exact KB limit with the Exam Photo & Signature Resizer. Always confirm the background colour and dimensions in the official notification first — some exams specify white, others a light colour.",
        ],
      },
      {
        heading: "Clean a signature background",
        paragraphs: [
          "A signature photographed on ruled or greyish paper uploads badly and can look faint at 10KB–20KB. Removing the background and placing the strokes on clean white keeps them dark and readable after compression. Start from a signature written large with a dark pen on plain paper, photographed straight-on in even light.",
        ],
      },
    ],
    nextSteps: [
      { href: "/exam-photo-signature-resizer", label: "Resize the white-background photo to the KB limit", description: "SSC signature 10KB–20KB, exam photo 20KB/50KB targets." },
      { href: "/image-optimizer", label: "Compress the cut-out image to 20KB/50KB/100KB", description: "for form fields with an exact size cap." },
    ],
    relatedIds: ["image-optimizer", "video-compressor", "pdf-image-converter"],
  },
  {
    id: "image-optimizer",
    name: "Image Optimizer & Exam Resizer",
    shortName: "Image / Exam Resizer",
    href: "/image-optimizer",
    category: "image",
    categoryLabel: "Image & AI Tools",
    icon: "minimize",
    tagline:
      "Batch resize/convert images to WebP ZIP, or compress SSC/UPSC photos under 20KB/50KB with name & date.",
    seoIntro:
      "Optimize single or batch images for fast websites and social media with WebP/JPEG/PNG export and ZIP downloads — or switch to Exam Photo & Signature Mode to compress passport photos and signatures under 20KB, 50KB, or 100KB with optional Name & Date of Photo (DOP) footer stamping required on SSC and Indian government forms.",
    highlights: [
      "Batch optimize multiple images & Download All as ZIP in Standard Mode",
      "Social presets (Instagram, YouTube, LinkedIn, Blog) & aspect ratio lock",
      "Binary-search target KB cap compressor (20KB, 50KB, 100KB, custom KB)",
      "Built-in Name & Date of Photo (DOP) stamp strip for SSC/exam photos",
    ],
    metaTitle:
      "Compress Image to 20KB/50KB/100KB Online | iLoveSmallPDF",
    metaDescription:
      "Compress a photo or signature to a 20KB, 50KB or 100KB target for exam and government forms, or batch-optimise images to ZIP in your browser.",
    keywords: [
      "compress image to 20kb",
      "compress image to 50kb",
      "compress image to 100kb",
      "image optimizer batch webp",
      "resize photo to 20kb",
      "ssc photo with name and date maker",
      "upsc photo resize 50kb",
      "passport photo resizer 3.5x4.5 cm",
      "compress image to target kb",
      "resize image online free",
      "batch compress images to zip",
      "convert image to webp online",
    ],
    badge: "Upgraded",
    howToTitle: "How to Batch Optimize or Resize Exam Photos",
    howToSteps: [
      {
        title: "Choose Standard Batch or Exam Mode",
        description:
          "Use Standard Mode to resize and convert one or multiple images to WebP/JPEG/PNG. Switch to Exam Mode for strict KB caps.",
      },
      {
        title: "Upload your photo(s)",
        description:
          "Select one image for exam forms or multiple images for batch web compression and social media sizing.",
      },
      {
        title: "Apply presets, KB target & DOP stamp",
        description:
          "Pick Instagram, YouTube, LinkedIn, or SSC/UPSC/Passport presets. In Exam Mode, optionally add your Name & Photo Date directly onto the bottom strip.",
      },
      {
        title: "Download optimized files or ZIP",
        description:
          "Review file-size savings and quality level, then save individual images or download your entire batch as one ZIP file.",
      },
    ],
    faqs: [
      {
        question: "Can I add my Name and Date of Photo (DOP) for SSC forms?",
        answer:
          "Yes! In Exam Photo & Signature Mode, enable the Name & Date Stamp option, type your name and photo date, and our tool renders a clean white footer bar automatically while still keeping the JPEG under your chosen KB cap.",
      },
      {
        question: "Can I optimize multiple images at once and download a ZIP?",
        answer:
          "Yes. Standard Mode supports multi-image batch uploads with individual size savings and a single Download All as ZIP button.",
      },
      {
        question: "How does the compressor help the photo stay under 20KB or 50KB?",
        answer:
          "It runs a binary search across JPEG quality settings (plus a gentle dimension fallback for extremely tight limits) to aim for a final file at or below your requested KB target; verify the downloaded size before uploading.",
      },
      {
        question: "Should I convert website images to WebP?",
        answer:
          "Often. WebP can be smaller than JPEG at similar visual quality, which may help page loading; compare the actual output for your images.",
      },
      {
        question: "Are my passport photos or signatures ever uploaded?",
        answer:
          "Resizing, stamping, and compression are designed to run inside your browser canvas rather than uploading the image to our server.",
      },
    ],
    sections: [
      {
        heading: "Compress an image to 20KB, 50KB or 100KB for a form upload",
        paragraphs: [
          "Government and exam portals usually state a maximum file size rather than asking for a vague 'smaller image'. In Exam Mode above, pick the exact KB cap from your notification — 20KB and 50KB are common for signatures and photos, 100KB for larger photo limits — or type a custom target. The compressor searches JPEG quality (and, for very tight caps, dimensions) to land at or below that target, then shows the final size so you can verify it before uploading.",
          "If the form also states a minimum size or fixed pixel dimensions, check those too: a file can be under the maximum yet still be rejected for being too small or the wrong shape. Always confirm the numbers in the official notification for your exam and cycle.",
        ],
      },
      {
        heading: "Batch resize and compress images for a website or listing",
        paragraphs: [
          "In Standard Mode, add several JPG, PNG, or WebP images at once, apply a social or blog size preset (Instagram, YouTube, LinkedIn) or your own dimensions with aspect-ratio lock, and download the set as one ZIP. Converting photographs to WebP usually cuts file size at similar quality, which helps product listings and blog pages load faster on mobile data. Keep PNG for logos, screenshots, and graphics with sharp text or transparency.",
        ],
      },
    ],
    nextSteps: [
      { href: "/images-to-pdf", label: "Convert the resized photo to PDF", description: "when the form asks for one PDF instead of loose images." },
      { href: "/background-remover", label: "Change the photo background to white first", description: "if your exam requires a plain background." },
    ],
    relatedIds: ["background-remover", "video-compressor", "pdf-image-converter"],
  },
  {
    id: "invoice-generator",
    name: "Invoice Generator",
    shortName: "Invoice Maker",
    href: "/invoice-generator",
    category: "business",
    categoryLabel: "Business & Utility Tools",
    icon: "receipt",
    tagline:
      "GST invoices with theme colors, HSN/SAC column, signature stamp, Paid ribbon & PDF export.",
    seoIntro:
      "Create crisp, client-ready A4 invoices directly in your browser with automatic draft saving. Add your company logo and authorized signature, choose a brand accent color, toggle HSN/SAC codes and CGST/SGST split for Indian GST billing, mark invoices Paid/Pending/Draft, and download A4 PDFs.",
    highlights: [
      "5 accent color themes (Cobalt, Indigo, Emerald, Rose, Slate)",
      "Status ribbon (Unpaid / Paid / Draft / Overdue) & signature image upload",
      "Optional HSN/SAC column + automatic CGST/SGST split for India",
      "Auto-save to localStorage, multi-currency & crisp A4 PDF / Print",
    ],
    metaTitle:
      "Free GST Invoice Generator for India | iLoveSmallPDF",
    metaDescription:
      "Create GST invoices with logo, signature, HSN/SAC codes and CGST/SGST or IGST split, then download a print-ready A4 PDF. Drafts save locally.",
    keywords: [
      "free invoice generator",
      "gst invoice generator with hsn code",
      "cgst sgst invoice maker pdf",
      "freelance invoice template india",
      "invoice generator with signature",
    ],
    howToTitle: "How to Create a Branded GST Invoice",
    howToSteps: [
      {
        title: "Customize branding & status",
        description:
          "Pick a brand accent color, upload your logo and authorized signature, and choose invoice status (Draft, Unpaid, Paid, or Overdue).",
      },
      {
        title: "Fill sender, client & currency details",
        description:
          "Add business/client addresses, GSTIN/Tax IDs, dates, invoice number, and choose INR, USD, EUR, GBP, CAD, or AUD.",
      },
      {
        title: "Add line items, HSN/SAC & GST",
        description:
          "Toggle HSN/SAC column if needed, reorder items with arrows, add % or flat discounts, and split GST cleanly into CGST + SGST.",
      },
      {
        title: "Download A4 PDF or print",
        description:
          "Your work auto-saves locally in your browser. Click Download PDF for a crisp A4 document or Print A4 for native printing.",
      },
    ],
    faqs: [
      {
        question: "Does it support HSN/SAC codes and CGST/SGST for Indian GST?",
        answer:
          "Yes. Toggle the HSN/SAC Column checkbox for goods/services codes and turn on CGST/SGST Split to divide your GST rate evenly across two lines.",
      },
      {
        question: "Can I add my signature and mark an invoice as Paid?",
        answer:
          "Yes. Upload any PNG/JPG signature image to place it cleanly at the bottom of your invoice, and pick Unpaid, Paid, Draft, or Overdue to display a matching badge.",
      },
      {
        question: "Are my invoice drafts stored on a server?",
        answer:
          "No. Drafts auto-save inside your browser's localStorage. Use Clear Draft anytime to wipe it.",
      },
      {
        question: "Which currencies are supported?",
        answer:
          "INR (₹), USD ($), EUR (€), GBP (£), CAD ($), and AUD ($) with localized number formatting.",
      },
      {
        question: "What must a GST tax invoice contain under Rule 46?",
        answer:
          "Rule 46 of the CGST Rules lists the particulars of a tax invoice: supplier name, address and GSTIN; a consecutive serial number; date of issue; recipient name, address and GSTIN/UIN if registered; HSN/SAC code; description, quantity and unit; total value and taxable value; tax rate and amount (CGST/SGST or IGST); place of supply for inter-state supplies; and the supplier's signature or digital signature. This generator provides fields for these items — check the current rules for your supply before issuing.",
      },
      {
        question: "CGST/SGST or IGST — which should my invoice show?",
        answer:
          "Broadly, intra-state supplies split GST into CGST plus SGST, while inter-state supplies use IGST. The deciding factor is the place of supply, which is not always simply the client's address, so confirm the treatment for your transaction before selecting the split in the generator.",
      },
      {
        question: "Can I customize the invoice color theme?",
        answer:
          "Yes. Choose Cobalt Blue, Royal Indigo, Emerald Mint, Crimson Rose, or Executive Slate to match your company branding.",
      },
    ],
    sections: [
      {
        heading: "GST invoice checklist (Rule 46 particulars)",
        paragraphs: [
          "Before downloading, run through the particulars Rule 46 of the CGST Rules expects on a tax invoice. The generator has a field for each of these; leaving one blank is the most common reason a customer asks for a re-issued invoice or cannot claim input tax credit cleanly.",
        ],
        bullets: [
          "Your business name, address and GSTIN, and the recipient's name, address and GSTIN/UIN if registered",
          "A consecutive invoice serial number and the date of issue",
          "HSN code for goods or SAC code for services, with description, quantity and unit",
          "Total value, taxable value after discount, and the GST rate",
          "Tax amount split correctly: CGST + SGST for intra-state supplies, IGST for inter-state supplies",
          "Place of supply (with state name) for inter-state supplies",
          "Your signature or digital signature, and amount in words where your format includes it",
        ],
      },
      {
        heading: "Numbering and record-keeping",
        paragraphs: [
          "Keep invoice numbers consecutive within a financial year and avoid reusing a number after cancelling an invoice; issue a credit note instead of quietly editing a sent bill. Save the downloaded PDF with your sales records, and reconcile UPI or bank receipts against invoice numbers so month-end GST filing is a matching exercise rather than a search.",
        ],
      },
    ],
    nextSteps: [
      { href: "/upi-qr-code-generator", label: "Add a UPI QR code for payment", description: "generate a scan-and-pay code to print or share with the invoice." },
      { href: "/merge-pdf", label: "Merge invoice pages into one PDF", description: "combine the invoice with annexures or delivery documents." },
    ],
    relatedIds: ["upi-qr-code-generator", "qr-code-generator", "pdf-editor"],
  },
  {
    id: "pdf-to-word",
    name: "PDF to Word Converter",
    shortName: "PDF to Word",
    href: "/pdf-to-word",
    category: "pdf",
    categoryLabel: "PDF Tools",
    icon: "file-pen",
    tagline:
      "Convert a PDF with selectable text into an editable Word (.docx) file in your browser — no upload.",
    seoIntro:
      "Turn a text-based PDF — a report, circular, resume, or notice — into an editable Microsoft Word .docx document without uploading it anywhere. The converter reads the selectable text layer page by page in your browser, rebuilds paragraphs and headings, keeps bold text bold, and saves a .docx you can open in Word, Google Docs, or LibreOffice. It is built for editing the words, not for cloning a designed layout.",
    highlights: [
      "Editable .docx output from PDFs with selectable text",
      "Headings and bold text carried over where detectable",
      "Page breaks preserved between PDF pages",
      "Runs in your browser — the PDF is not uploaded",
    ],
    metaTitle: "PDF to Word Converter — Editable DOCX | iLoveSmallPDF",
    metaDescription:
      "Convert a PDF with selectable text to an editable Word .docx file in your browser. No upload, no sign-up; scanned PDFs need OCR first.",
    keywords: [
      "pdf to word converter",
      "convert pdf to docx online free",
      "pdf to editable word no upload",
      "pdf to word without email",
    ],
    badge: "New",
    howToTitle: "How to Convert a PDF to Word",
    howToSteps: [
      {
        title: "Add your PDF",
        description:
          "Drop a PDF that contains selectable text. If you can highlight words in a PDF reader, this converter can read them.",
      },
      {
        title: "Convert in your browser",
        description:
          "Text is extracted page by page on your device and rebuilt into paragraphs, headings, and bold runs.",
      },
      {
        title: "Download the .docx",
        description:
          "Save the Word file and open it in Word, Google Docs, or LibreOffice to edit, restyle, or copy sections.",
      },
      {
        title: "Check layout-sensitive parts",
        description:
          "Tables, columns, headers, and footers may need tidying. Compare against the original PDF before sharing.",
      },
    ],
    faqs: [
      {
        question: "Will the Word file look exactly like the PDF?",
        answer:
          "No — and be wary of any tool that promises that. This converter rebuilds the text flow (paragraphs, headings, bold, page breaks) so the document is easy to edit. Exact fonts, columns, table borders, headers, and image placement from a designed PDF will differ. If you only need small text changes in place, use the PDF Editor instead.",
      },
      {
        question: "Can it convert a scanned PDF to Word?",
        answer:
          "Not directly. A scan is a picture of text with no selectable text layer, so it needs OCR (optical character recognition) first — use the OCR PDF tool to get editable English or Hindi text, then paste it into a document. This converter tells you when a PDF has no extractable text instead of giving you an empty document.",
      },
      {
        question: "Are images and tables kept?",
        answer:
          "Images embedded in the PDF are not carried into the .docx, and tables come across as lines of text that may need reformatting into a Word table. For image-heavy pages, the PDF to JPG converter preserves how a page looks.",
      },
      {
        question: "Is my PDF uploaded to a server?",
        answer:
          "No. Extraction and .docx creation run in your browser using PDF.js. The file stays on your device, which suits contracts, circulars, and personal documents.",
      },
      {
        question: "Which apps open the downloaded file?",
        answer:
          "The output is a standard .docx, so Microsoft Word, Google Docs, LibreOffice Writer, and WPS Office can all open and edit it.",
      },
    ],
    sections: [
      {
        heading: "PDF to Word without uploading: when this is the right tool",
        paragraphs: [
          "Choose PDF to Word when you need to reuse or rewrite the text: updating an old circular, copying clauses into a new agreement draft, turning a notice into an editable announcement, or recovering the text of a resume. Because conversion happens on your device, you do not have to email a private document to a conversion website and wait for a download link.",
          "Choose a different tool when the layout itself is the point. To change a few words while keeping the page design, edit the PDF directly. To share how a page looks, export it as JPG. To shrink a file for an upload portal, compress the PDF instead of converting it.",
        ],
      },
    ],
    nextSteps: [
      { href: "/pdf-editor", label: "Edit PDF text in place instead", description: "when only a few words change and layout must stay put." },
      { href: "/compress-pdf", label: "Compress the PDF to 100KB/200KB", description: "when the real problem is an upload size limit." },
    ],
    relatedIds: ["pdf-editor", "merge-split-compress-pdf", "pdf-image-converter"],
  },
  {
    id: "upi-qr-code-generator",
    name: "UPI QR Code Generator for Shops",
    shortName: "UPI QR Generator",
    href: "/upi-qr-code-generator",
    category: "business",
    categoryLabel: "Business & Utility Tools",
    icon: "qr-code",
    tagline:
      "Create a scan-and-pay UPI QR for your shop counter, stall, or invoice — open amount or fixed amount, print-ready.",
    seoIntro:
      "Make a UPI payment QR code for a shop counter, market stall, home business, or printed invoice. Enter your UPI ID and the payee name customers should see, leave the amount open for variable bills or fix it for a single product or fee, add a PAY WITH UPI frame, and download a print-ready SVG or high-resolution PNG. The code is static — it encodes your payment details directly, with no redirect service and no expiry date set by us.",
    highlights: [
      "Open-amount counter QR or fixed-amount product QR",
      "PAY WITH UPI frame label for printed posters",
      "SVG for print shops, 1024px PNG for WhatsApp and invoices",
      "Standard upi://pay format for major UPI apps",
    ],
    metaTitle: "UPI QR Code Generator for Shops Free | iLoveSmallPDF",
    metaDescription:
      "Create a UPI scan-and-pay QR code for your shop, stall or invoice. Open or fixed amount, PAY WITH UPI frame, print-ready SVG/PNG download.",
    keywords: [
      "upi qr code generator",
      "qr code generator for shop",
      "scan and pay qr code maker",
      "upi payment qr with amount",
      "print upi qr poster",
    ],
    badge: "New",
    howToTitle: "How to Make a UPI QR Code for Your Shop",
    howToSteps: [
      {
        title: "Copy your UPI ID",
        description:
          "Copy the UPI ID (VPA) from your banking or payment app instead of typing it from memory, and add the payee name exactly as customers should see it.",
      },
      {
        title: "Choose open or fixed amount",
        description:
          "Leave the amount blank for a counter code where every bill differs. Enter an amount only for a fixed-price product, fee, or donation.",
      },
      {
        title: "Style and frame it",
        description:
          "Keep high contrast, add the PAY WITH UPI frame, and be cautious with centre logos — test scannability at print size.",
      },
      {
        title: "Download, print, and test",
        description:
          "Export SVG for a print shop or PNG for digital sharing, then scan the final print with UPI apps and confirm the payee name before displaying it.",
      },
    ],
    faqs: [
      {
        question: "Which UPI apps can scan this QR code?",
        answer:
          "The code uses the standard NPCI upi://pay format, which major UPI apps in India — such as Google Pay, PhonePe, Paytm, and BHIM — are built to read. Always test your exported code in the apps your customers use before printing in bulk.",
      },
      {
        question: "Open amount or fixed amount for a shop counter?",
        answer:
          "Open amount suits a counter where each bill differs: the customer scans and types the total. Fixed amount suits one product, a class fee, or a donation jar. If you print both, label them clearly so customers scan the right one.",
      },
      {
        question: "Does the QR code expire or charge a fee?",
        answer:
          "This is a static QR: your UPI ID is encoded directly in the pattern, with no redirect or expiry date set by us, and we charge nothing to generate it. It stops being useful only if your UPI ID or account changes — then generate and display a fresh code everywhere.",
      },
      {
        question: "How do I print a shop poster that scans reliably?",
        answer:
          "Download the SVG, print it large with a clear white border (quiet zone) around the code, and avoid glossy lamination glare at counter height. Display your payee name in text beside the code, test the printed poster with a phone, and inspect it regularly for replacement stickers.",
      },
      {
        question: "Do I ever enter my UPI PIN to receive a payment?",
        answer:
          "No. Receiving money never requires your PIN. If someone asks you to enter a PIN or approve an unexpected collect request to 'receive' a payment, stop and verify through your bank's official channels — that is a common fraud pattern.",
      },
      {
        question: "Can I share the QR on WhatsApp or put it on an invoice?",
        answer:
          "Yes. Download the PNG and send it on WhatsApp, or place it on a bill so the customer can scan and pay the invoice amount. For a fixed invoice total, generate a fixed-amount code and still verify the payee name shown in the app.",
      },
    ],
    sections: [
      {
        heading: "Counter poster, invoice, or WhatsApp: pick the right format",
        paragraphs: [
          "For a printed counter poster, the SVG download scales cleanly to A5 or A4 at a print shop. For WhatsApp, a menu PDF, or an invoice, the 1024px PNG drops straight into chats and documents. In every case the payment details live inside the QR pattern itself, so the same code keeps working without a subscription or redirect page.",
          "Pair the code with your business name in plain text. Customers compare that name with the payee name their app shows after scanning, which is the simplest protection against a swapped or mistyped code.",
        ],
      },
    ],
    nextSteps: [
      { href: "/invoice-generator", label: "Create a GST invoice for the same customer", description: "bill first, then let them scan and pay." },
      { href: "/qr-code-generator", label: "Make QR codes for Wi-Fi, WhatsApp, or your website", description: "the full QR generator with six code types." },
    ],
    relatedIds: ["invoice-generator", "qr-code-generator", "image-optimizer"],
  },
  {
    id: "rotate-pdf",
    name: "Rotate PDF Pages",
    shortName: "Rotate PDF",
    href: "/rotate-pdf",
    category: "pdf",
    categoryLabel: "PDF Tools",
    icon: "layers",
    tagline: "Rotate all PDF pages or only selected pages by 90° or 180° — fix sideways scans in your browser, no upload.",
    seoIntro: "Fix a PDF whose pages open sideways or upside down — common with phone scans, photographed documents, and certificate copies. Rotate every page at once, or enter a page range such as 1-3, 5 to straighten only the pages that need it. Rotation changes the page orientation stored in the file, so the document opens correctly in every reader and print preview, and it runs entirely in your browser without uploading the document.",
    highlights: ["Rotate all pages or a selected page range", "90° clockwise, 180°, or 90° counter-clockwise", "Fix sideways phone scans and certificates", "No upload, no sign-up, no watermark"],
    metaTitle: "Rotate PDF Pages Online Free — No Upload | iLoveSmallPDF",
    metaDescription: "Rotate all PDF pages or selected pages 90° or 180° to fix sideways scans. Free, in your browser, no upload or sign-up.",
    keywords: ["rotate pdf online free","rotate pdf pages","fix sideways pdf scan","rotate pdf 90 degrees","turn pdf page upright mobile"],
    badge: "New",
    howToTitle: "How to Rotate PDF Pages",
    howToSteps: [
      { title: "Add your PDF", description: "Drop the PDF with sideways or upside-down pages. It opens locally in your browser." },
      { title: "Choose angle and pages", description: "Pick 90° clockwise, 180°, or 90° counter-clockwise. Leave pages blank for all, or enter a range like 1-3, 5." },
      { title: "Rotate and download", description: "Run the rotation and save the corrected PDF, then open it once to confirm every page is upright." },
    ],
    faqs: [
      { question: "Can I rotate only some pages of a PDF?", answer: "Yes. Enter a page range such as 1-3, 5 and only those pages turn; the rest keep their current orientation. Leave the field blank to rotate every page." },
      { question: "My scanned PDF pages are sideways. Which angle do I pick?", answer: "If the top of the page points to the right, rotate 90° counter-clockwise. If it points to the left, rotate 90° clockwise. Upside-down pages need 180°. If unsure, rotate a copy and check the result — the original stays untouched." },
      { question: "Will rotating change the text or quality?", answer: "No. Rotation changes the orientation stored for each page; text, images, and resolution are not re-rendered or compressed." },
      { question: "Is my PDF uploaded to a server?", answer: "No. Rotation runs in your browser, so ID documents, certificates, and contracts stay on your device." },
    ],
    sections: [{ heading: "Rotate a scanned PDF on your phone", paragraphs: ["Phone scans and photographed documents often save landscape pages into a portrait PDF, which form portals and printers then display sideways. Open this page on the phone, select the PDF, rotate the affected pages, and download the corrected copy before uploading it to the form — portals rarely offer a rotate option after submission."] }],
    nextSteps: [
      { href: "/compress-pdf", label: "Compress the rotated PDF to 100KB/200KB", description: "if the straightened scan is too large for the portal." },
      { href: "/merge-pdf", label: "Merge corrected pages with other PDFs", description: "to build one application bundle in order." },
    ],
    relatedIds: ["merge-split-compress-pdf", "pdf-editor", "pdf-image-converter"],
  },

  {
    id: "add-page-numbers-to-pdf",
    name: "Add Page Numbers to PDF",
    shortName: "Page Numbers",
    href: "/add-page-numbers-to-pdf",
    category: "pdf",
    categoryLabel: "PDF Tools",
    icon: "file-pen",
    tagline: "Add page numbers to a PDF — position, format, start number, and skip-cover option — in your browser, no upload.",
    seoIntro: "Add clear page numbers to a report, assignment, project file, or application bundle before printing or submitting it. Choose top or bottom, left, centre, or right, pick a plain number, 'Page N', or 'N / total' format, start counting from any number, and skip the cover page so numbering begins on the first content page. Numbering runs in your browser, so unpublished drafts and official documents are not uploaded anywhere.",
    highlights: ["Six positions: top/bottom × left/centre/right", "Formats: 1, Page 1, or 1 / 10", "Custom start number and skip-cover-page option", "No upload, no sign-up, no watermark"],
    metaTitle: "Add Page Numbers to PDF Online Free | iLoveSmallPDF",
    metaDescription: "Add page numbers to a PDF with position, format, start number and skip-cover options. Free in your browser, no upload.",
    keywords: ["add page numbers to pdf","page number pdf online free","number pdf pages","pdf page numbering for assignment","add footer page numbers pdf"],
    badge: "New",
    howToTitle: "How to Add Page Numbers to a PDF",
    howToSteps: [
      { title: "Add your PDF", description: "Drop the report, assignment, or bundle. It opens locally in your browser." },
      { title: "Pick position and format", description: "Choose where numbers sit and whether they read 1, Page 1, or 1 / 10. Set a start number if this file continues another document." },
      { title: "Skip the cover if needed", description: "Tick skip-first-page for title pages, then download and check the first and last numbered pages." },
    ],
    faqs: [
      { question: "Can I start numbering from a number other than 1?", answer: "Yes. Set the start number when this PDF is a chapter or annexure that continues an earlier document." },
      { question: "Can I leave the cover page unnumbered?", answer: "Yes. Tick 'Skip first page' and numbering starts on the second page, which suits assignments and reports with a title page." },
      { question: "Where do the numbers appear?", answer: "At the top or bottom margin, aligned left, centre, or right, in a small grey font that stays clear of body text on standard page sizes. Check pages with very tight margins before printing." },
      { question: "Is my PDF uploaded?", answer: "No. Page numbers are drawn onto the file in your browser; the document is not sent to our server." },
    ],
    sections: [{ heading: "Page numbers for assignments and application bundles", paragraphs: ["Examiners and document checkers use page numbers to reference annexures ('see page 14'), and a merged bundle of certificates is far easier to verify when every page is numbered in sequence. Merge first, rotate any sideways pages, then add numbers last so the sequence matches the final document."] }],
    nextSteps: [
      { href: "/merge-pdf", label: "Merge documents into one bundle first", description: "then number the combined file in one pass." },
      { href: "/watermark-pdf", label: "Add a DRAFT or CONFIDENTIAL watermark", description: "for review copies of the same document." },
    ],
    relatedIds: ["merge-split-compress-pdf", "watermark-pdf", "pdf-editor"],
  },
  {
    id: "watermark-pdf",
    name: "Add Watermark to PDF",
    shortName: "Watermark PDF",
    href: "/watermark-pdf",
    category: "pdf",
    categoryLabel: "PDF Tools",
    icon: "wand",
    tagline: "Stamp DRAFT, CONFIDENTIAL, or your business name diagonally across every PDF page — in your browser, no upload.",
    seoIntro: "Add a diagonal text watermark to every page of a PDF before sharing a draft, quotation, sample, or confidential document. Type your own words — DRAFT, CONFIDENTIAL, SAMPLE, or your business name — choose how light or strong it appears, and download the stamped copy. The watermark is drawn onto each page in your browser, so the document itself is never uploaded.",
    highlights: ["Custom text: DRAFT, CONFIDENTIAL, business name", "Light to strong opacity, three sizes", "Applied diagonally to every page", "No upload, no sign-up"],
    metaTitle: "Add Watermark to PDF Online Free | iLoveSmallPDF",
    metaDescription: "Stamp DRAFT, CONFIDENTIAL or your business name as a diagonal watermark on every PDF page. Free in your browser, no upload.",
    keywords: ["add watermark to pdf","watermark pdf online free","draft watermark pdf","confidential stamp pdf","pdf watermark text"],
    badge: "New",
    howToTitle: "How to Add a Watermark to a PDF",
    howToSteps: [
      { title: "Add your PDF", description: "Drop the document. It opens locally in your browser." },
      { title: "Type the watermark text", description: "Use DRAFT, CONFIDENTIAL, SAMPLE, or your business name, then pick opacity and size." },
      { title: "Download the stamped copy", description: "Save the watermarked PDF and check that text underneath stays readable on a dense page." },
    ],
    faqs: [
      { question: "Can a watermark be removed by the recipient?", answer: "A visible watermark discourages casual reuse and marks a document's status, but it is not copy protection: a determined recipient with PDF software may be able to remove or cover it. Do not rely on a watermark alone for sensitive documents." },
      { question: "How light should the watermark be?", answer: "Light (around 18%) suits drafts that people must read closely. Use a stronger setting for samples and quotations where the marking should survive photocopying." },
      { question: "Does it watermark every page?", answer: "Yes, the text is stamped diagonally across every page at the size and opacity you choose." },
      { question: "Is my document uploaded?", answer: "No. The watermark is drawn in your browser, which suits confidential drafts and client quotations." },
    ],
    sections: [{ heading: "Watermark drafts, quotations, and samples", paragraphs: ["A DRAFT stamp prevents an early version being mistaken for the final document; CONFIDENTIAL signals handling care; a business-name watermark on a sample or price list keeps your branding attached when the file is forwarded. Keep the unwatermarked original separately — once stamped, removing the mark cleanly from your own copy is not something this tool does."] }],
    nextSteps: [
      { href: "/add-page-numbers-to-pdf", label: "Add page numbers to the same document", description: "for review copies people will annotate." },
      { href: "/compress-pdf", label: "Compress the watermarked PDF for email", description: "to a 100KB/200KB target if needed." },
    ],
    relatedIds: ["add-page-numbers-to-pdf", "pdf-editor", "merge-split-compress-pdf"],
  },

  {
    id: "delete-pdf-pages",
    name: "Delete Pages from PDF",
    shortName: "Delete PDF Pages",
    href: "/delete-pdf-pages",
    category: "pdf", categoryLabel: "PDF Tools", icon: "layers",
    tagline: "Remove blank, duplicate, or unwanted pages from a PDF by page number — in your browser, no upload.",
    seoIntro: "Delete specific pages from a PDF without re-creating the document: blank scanner pages, duplicate copies, an annexure that should not be shared, or the instruction sheet in front of a form. Enter the page numbers to remove, such as 2, 5-7, 10, and download a clean copy with every other page unchanged. Deleting runs in your browser, so application bundles, statements, and agreements are not uploaded anywhere.",
    highlights: ["Delete single pages or ranges like 2, 5-7", "Remaining pages keep original quality", "Remove blank scan pages before form upload", "No upload, no sign-up, no watermark"],
    metaTitle: "Delete Pages from PDF Online Free | iLoveSmallPDF",
    metaDescription: "Remove blank, duplicate or unwanted pages from a PDF by page number or range. Free in your browser, no upload or sign-up.",
    keywords: ["delete pages from pdf","remove pdf pages online free","delete blank page in pdf","remove pages from pdf mobile"],
    badge: "New",
    howToTitle: "How to Delete Pages from a PDF",
    howToSteps: [
      { title: "Add your PDF", description: "Drop the PDF and note the page count. Open it in a reader first if you are unsure which pages to remove." },
      { title: "Enter pages to delete", description: "Type page numbers or ranges, for example 2, 5-7, 10. Page 1 is the first page of the file." },
      { title: "Download and check", description: "Save the cleaned PDF and page through it once — check the pages either side of each deletion still read correctly." },
    ],
    faqs: [
      { question: "Can I delete several pages at once?", answer: "Yes. Combine single pages and ranges in one entry, such as 1, 4-6, 9. Every listed page is removed in one pass." },
      { question: "Will deleting pages reduce quality?", answer: "No. The remaining pages are copied as they are; text stays selectable and images keep their resolution." },
      { question: "Can I delete every page?", answer: "No — at least one page must remain, and the tool stops you if the range covers the whole file. Keep your original as a backup in any case." },
      { question: "Is deleting pages the same as redacting?", answer: "No. Deleting removes whole pages. If sensitive text sits on a page you keep, that text is still in the file; use whiteout in the PDF Editor for visual covering, and check the export carefully before sharing." },
      { question: "Is my PDF uploaded?", answer: "No. Pages are removed in your browser, which suits statements, ID bundles, and signed agreements." },
    ],
    sections: [{ heading: "Clean a document bundle before uploading it to a form", paragraphs: ["Scanned application bundles often carry blank backs of pages, duplicate certificate copies, and instruction sheets the portal never asked for. Extra pages inflate file size and can confuse a document checker. Delete them here, then compress the cleaned bundle to the portal's KB limit and, if the checker references annexures, add page numbers last so the sequence is final."] }],
    nextSteps: [
      { href: "/compress-pdf", label: "Compress the cleaned PDF to 100KB/200KB", description: "once only the needed pages remain." },
      { href: "/add-page-numbers-to-pdf", label: "Add page numbers to the final bundle", description: "so annexures can be referenced by page." },
      { href: "/split-pdf", label: "Extract pages instead of deleting them", description: "when the removed part is what you actually need." },
    ],
    relatedIds: ["split-pdf", "merge-split-compress-pdf", "rotate-pdf"],
  },
  {
    id: "crop-pdf",
    name: "Crop PDF Pages",
    shortName: "Crop PDF",
    href: "/crop-pdf",
    category: "pdf", categoryLabel: "PDF Tools", icon: "layers",
    tagline: "Trim white margins from scanned PDF pages by percentage — all pages or a range, in your browser.",
    seoIntro: "Crop the wide white borders that phone scans and photocopies leave around a document, so the actual content fills the page when printed, read on a phone, or uploaded to a form. Choose a trim from 5% to 30% of the page width and height, apply it to every page or a selected range, and download the tighter copy. Cropping adjusts the visible page area in your browser without uploading the file.",
    highlights: ["Trim 5%–30% of margins evenly", "All pages or a selected page range", "Make scanned documents fill the page", "No upload, no sign-up"],
    metaTitle: "Crop PDF Pages Online Free — Trim Margins | iLoveSmallPDF",
    metaDescription: "Crop white margins from scanned PDF pages by 5% to 30%, all pages or a range. Free in your browser, no upload.",
    keywords: ["crop pdf online free","trim pdf margins","crop scanned pdf","remove white border pdf"],
    badge: "New",
    howToTitle: "How to Crop PDF Margins",
    howToSteps: [
      { title: "Add your PDF", description: "Drop the scanned or printed PDF whose pages have wide white borders." },
      { title: "Choose the trim", description: "Start with 10% for a typical scan border. Apply to all pages or enter a range like 1-3, 5." },
      { title: "Download and inspect", description: "Open the cropped copy and confirm no text, stamp, or signature near the edges was cut off." },
    ],
    faqs: [
      { question: "Does cropping delete the trimmed content?", answer: "Cropping sets the visible page area (the crop box). Content outside it is hidden in normal readers but may still exist in the file, so do not use cropping to hide sensitive information — delete those pages or whiteout the text instead, and verify the result." },
      { question: "How much should I crop a phone scan?", answer: "Start at 10%. If borders remain, run the result through again at 5%. Avoid heavy crops on pages with stamps, signatures, or page numbers near the edge." },
      { question: "Will cropped pages print bigger?", answer: "The visible area is smaller, so 'fit to page' printing scales the content up. Check print preview before a bulk print." },
      { question: "Is my PDF uploaded?", answer: "No. Cropping runs in your browser; the document stays on your device." },
    ],
    sections: [{ heading: "Crop first, then compress for form uploads", paragraphs: ["A scan that is mostly white border wastes its file-size budget on empty space and looks small in a checker's preview. Cropping the margins first means compression spends its quality on the text itself, and the document reads larger on a phone. Keep the uncropped original until the submission is accepted, in case the portal wants full A4 pages."] }],
    nextSteps: [
      { href: "/compress-pdf", label: "Compress the cropped PDF to 100KB/200KB", description: "for the form upload limit." },
      { href: "/rotate-pdf", label: "Rotate sideways pages upright", description: "before or after cropping the borders." },
    ],
    relatedIds: ["rotate-pdf", "delete-pdf-pages", "merge-split-compress-pdf"],
  },
  {
    id: "pdf-to-text",
    name: "PDF to Text Converter",
    shortName: "PDF to Text",
    href: "/pdf-to-text",
    category: "pdf", categoryLabel: "PDF Tools", icon: "file-pen",
    tagline: "Extract selectable text from a PDF into an editable preview, copy it, or download a .txt file — no upload.",
    seoIntro: "Pull the plain text out of a PDF — a circular, notice, report, or question paper — so you can copy, search, quote, or reuse it without retyping. The extractor reads the selectable text layer page by page in your browser, shows an editable preview with page markers, and lets you copy everything or download a .txt file. Formatting is intentionally plain: this is for the words, not the layout.",
    highlights: ["Editable text preview with page markers", "Copy all text or download .txt", "Word count shown after extraction", "No upload — text stays on your device"],
    metaTitle: "PDF to Text Converter Online Free | iLoveSmallPDF",
    metaDescription: "Extract text from a PDF with selectable text into an editable preview. Copy it or download a .txt file, free in your browser.",
    keywords: ["pdf to text converter","extract text from pdf online free","copy text from pdf","pdf to txt no upload"],
    badge: "New",
    howToTitle: "How to Extract Text from a PDF",
    howToSteps: [
      { title: "Add your PDF", description: "Drop a PDF with selectable text. If you can highlight words in a reader, extraction will work." },
      { title: "Review the preview", description: "Read through the extracted text with page markers and fix anything directly in the preview box." },
      { title: "Copy or download", description: "Copy the text to paste elsewhere, or download it as a .txt file for notes and records." },
    ],
    faqs: [
      { question: "Can it extract text from a scanned PDF?", answer: "Not directly. A scan is a picture of a page with no text layer, so it needs OCR first — use the OCR PDF tool, which recognises English and Hindi text from scans in your browser. This extractor tells you clearly instead of returning an empty file." },
      { question: "Will tables and columns keep their layout?", answer: "Plain text has no columns or table borders. Rows usually arrive as lines of text in reading order, but complex layouts need checking. For an editable document with headings and bold, use PDF to Word instead." },
      { question: "Why is some text out of order?", answer: "PDFs store text in drawing order, not always reading order — headers, footers, and side notes can land in unexpected places. The editable preview lets you fix the order before copying." },
      { question: "Is my PDF uploaded?", answer: "No. Extraction runs in your browser, which suits circulars, contracts, and personal documents." },
    ],
    sections: [{ heading: "PDF to text vs PDF to Word: which do you need?", paragraphs: ["Choose plain text when you want the words for a message, notes, a spreadsheet paste, or searching across documents — it is the lightest, most portable output. Choose PDF to Word when the result must remain a document with headings, bold text, and page breaks that someone will edit and send back. Both need a selectable text layer; for a scan with no text layer, run OCR PDF first and proofread the recognised text."] }],
    nextSteps: [
      { href: "/ocr-pdf", label: "OCR a scanned PDF instead", description: "English and Hindi recognition for scans and page photos." },
      { href: "/pdf-to-word", label: "Convert to editable Word instead", description: "when headings and formatting should carry over." },
      { href: "/pdf-editor", label: "Edit the PDF text in place", description: "for small corrections without converting." },
    ],
    relatedIds: ["ocr-pdf", "pdf-to-word", "pdf-editor"],
  },
  {
    id: "image-converter",
    name: "Image Converter (JPG, PNG, WebP)",
    shortName: "Image Converter",
    href: "/image-converter",
    category: "image", categoryLabel: "Image & AI Tools", icon: "image-up",
    tagline: "Convert JPG to PNG, PNG to JPG, or images to WebP — single or batch with ZIP download, no upload.",
    seoIntro: "Convert images between JPG, PNG, and WebP when a form, website, or app insists on a specific format: PNG screenshots to JPG for an upload field, JPG photos to PNG for graphics work, or a batch of product photos to WebP so pages load faster. Add one image or many, pick the output format and quality, and download files individually or as one ZIP. Conversion runs in your browser, so photos are not uploaded.",
    highlights: ["JPG ↔ PNG ↔ WebP conversion", "Batch convert with ZIP download", "Quality choice for JPG/WebP output", "No upload, no sign-up, no watermark"],
    metaTitle: "Image Converter — JPG, PNG, WebP Free | iLoveSmallPDF",
    metaDescription: "Convert JPG to PNG, PNG to JPG or images to WebP, single or batch with ZIP download. Free in your browser, no upload.",
    keywords: ["image converter online free","jpg to png converter","png to jpg converter","convert image to webp","webp to jpg"],
    badge: "New",
    howToTitle: "How to Convert an Image Format",
    howToSteps: [
      { title: "Add your images", description: "Drop one JPG, PNG, or WebP image, or a whole batch. HEIC photos are not supported — convert those on the phone first." },
      { title: "Pick the output format", description: "JPG for photos and form uploads, PNG for transparency and graphics, WebP for the smallest website files. Set quality for JPG/WebP." },
      { title: "Download", description: "Save each converted image, or download the batch as one ZIP. Open one file to check quality before using the set." },
    ],
    faqs: [
      { question: "Which format should I choose for a form upload?", answer: "Most exam and government portals ask for JPG/JPEG for photo and signature fields. Convert to JPG here, then resize to the exact KB limit with the Exam Photo & Signature Resizer." },
      { question: "Does converting PNG to JPG keep transparency?", answer: "No — JPG has no transparency, so transparent areas become white. Keep PNG or WebP when the transparent background matters, such as logos and cut-outs." },
      { question: "Will converting to WebP make my website faster?", answer: "Usually. WebP photographs are often noticeably smaller than JPG at similar quality. Keep a JPG fallback for very old browsers if your audience needs it." },
      { question: "Are my images uploaded?", answer: "No. Conversion happens on a canvas in your browser; the files stay on your device." },
    ],
    sections: [{ heading: "PNG to JPG for exam and government form uploads", paragraphs: ["Screenshots and scans often save as PNG, while form portals specify JPG with a KB limit — the upload then fails on format before size is even checked. Convert the image to JPG here at high quality, then run it through the exam resizer to land inside the stated KB range without losing the signature strokes or facial detail the checker needs."] }],
    nextSteps: [
      { href: "/exam-photo-signature-resizer", label: "Resize the JPG to the exam KB limit", description: "SSC signature 10KB–20KB and photo targets." },
      { href: "/image-optimizer", label: "Compress images to 20KB/50KB/100KB", description: "batch optimisation with exact-KB targets." },
      { href: "/images-to-pdf", label: "Combine converted images into one PDF", description: "for document uploads that want a single file." },
    ],
    relatedIds: ["image-optimizer", "background-remover", "pdf-image-converter"],
  },
  {
    id: "sign-pdf",
    name: "Sign PDF Online",
    shortName: "Sign PDF",
    href: "/sign-pdf",
    category: "pdf", categoryLabel: "PDF Tools", icon: "file-pen",
    tagline: "Draw your signature on a PDF, add the date, and download the signed copy — in your browser, no upload.",
    seoIntro: "Sign a PDF agreement, declaration, application form, or letter without printing and rescanning it. Open the document, use the Sign / Draw tool to draw your signature with a mouse, finger, or stylus, add the date and your name as text if the form asks, and download the signed PDF. Signing runs in your browser, so contracts and ID documents are not uploaded to a server. This adds a visible signature image; it is not a cryptographic digital signature certificate.",
    highlights: ["Draw signature with finger, mouse, or stylus", "Add name, date, and place as text", "Stamp a scanned signature image instead", "No upload, no sign-up, no watermark"],
    metaTitle: "Sign PDF Online Free — Draw Signature | iLoveSmallPDF",
    metaDescription: "Draw your signature on a PDF, add name and date, and download the signed copy. Free in your browser, no upload or sign-up.",
    keywords: ["sign pdf online free","add signature to pdf","sign pdf on mobile","draw signature on pdf no upload"],
    badge: "New",
    howToTitle: "How to Sign a PDF",
    howToSteps: [
      { title: "Open your PDF", description: "Drop the agreement or form. It opens locally in your browser with the Sign / Draw tool ready." },
      { title: "Draw your signature", description: "Sign in the signature space with a finger, mouse, or stylus. Undo and redraw until it looks like your usual signature." },
      { title: "Add name and date", description: "Use Add Text for your printed name, date, and place where the document asks for them." },
      { title: "Download the signed PDF", description: "Export and open the signed copy once to confirm the signature sits in the right place on every page that needs it." },
    ],
    faqs: [
      { question: "Is this a legally valid digital signature?", answer: "This tool places a visible signature drawing on the page, like signing a printout and scanning it. It is not a certificate-based cryptographic digital signature (such as a DSC token signature). Whether a drawn signature is accepted depends on the counterparty and document — confirm for high-value or regulated agreements." },
      { question: "Can I sign on my phone?", answer: "Yes. Open this page on your phone, select the PDF, and draw with your finger. Zoom in on the signature area first for a steadier, correctly sized signature." },
      { question: "Can I use a photo of my signature instead of drawing?", answer: "Yes. Use the image stamp tool to place a PNG or JPG of your signature, then resize and position it. A signature photographed on plain white paper works best." },
      { question: "Is the document uploaded?", answer: "No. The PDF is opened, signed, and exported in your browser, which suits agreements, declarations, and bank forms." },
      { question: "The signed PDF is too large to upload. What now?", answer: "Compress the signed copy to the portal's limit (for example 100KB or 200KB) and re-check that the signature stays legible at the smaller size." },
    ],
    sections: [{ heading: "Sign, date, and submit a form from your phone", paragraphs: ["Many declarations and application forms still arrive as flat PDFs with a signature line and no fillable fields. Instead of printing, signing, and scanning, open the form here, fill the blanks with Add Text, draw your signature on the line, add the date, and export one clean PDF. If the portal caps the upload size, compress the signed copy afterwards and verify the signature and text remain readable before submitting."] }],
    nextSteps: [
      { href: "/compress-pdf", label: "Compress the signed PDF to 100KB/200KB", description: "to fit the portal upload limit." },
      { href: "/merge-pdf", label: "Merge the signed form with annexures", description: "into one submission bundle." },
      { href: "/pdf-editor", label: "Open the full PDF editor", description: "to edit existing text, highlight, or whiteout as well." },
    ],
    relatedIds: ["pdf-editor", "merge-split-compress-pdf", "watermark-pdf"],
  },
  {
    id: "protect-pdf",
    name: "Protect PDF with Password",
    shortName: "Protect PDF",
    href: "/protect-pdf",
    category: "pdf", categoryLabel: "PDF Tools", icon: "layers",
    tagline: "Add an AES-256 password to a PDF before sharing salary slips, statements, or agreements — in your browser, no upload.",
    seoIntro: "Password-protect a PDF so only people who know the password can open it — useful for salary slips, bank statements, agreements, ID copies, and exam documents sent over email or WhatsApp. Protection uses AES-256 encryption and runs entirely in your browser: neither the file nor the password is uploaded, so the password you set here is never seen by our server. Share the password through a different channel than the file itself.",
    highlights: ["AES-256 encryption, the current PDF standard", "Password never leaves your device", "Works on phone and computer browsers", "No upload, no sign-up, no watermark"],
    metaTitle: "Protect PDF with Password Online Free | iLoveSmallPDF",
    metaDescription: "Add an AES-256 password to a PDF in your browser. Free, no upload — file and password stay on your device.",
    keywords: ["protect pdf with password","password protect pdf online free","encrypt pdf online","add password to pdf no upload"],
    badge: "New",
    howToTitle: "How to Password-Protect a PDF",
    howToSteps: [
      { title: "Add your PDF", description: "Drop the document. It opens locally in your browser." },
      { title: "Set a password", description: "Type a password of at least 4 characters — longer is stronger — and repeat it to confirm." },
      { title: "Download and test", description: "Save the protected PDF and open it once to confirm it asks for the password before you share it." },
    ],
    faqs: [
      { question: "How strong is the encryption?", answer: "The tool applies AES-256 encryption, the algorithm current PDF standards recommend. Strength still depends on your password: a long phrase is far harder to guess than a date of birth or phone number." },
      { question: "Can you recover my password if I forget it?", answer: "No. The password is set in your browser and never sent to us, so there is nothing to recover from. Keep the unprotected original somewhere safe, or store the password in a password manager." },
      { question: "How should I share the password?", answer: "Send the file and password through different channels — for example the PDF by email and the password by a phone call or a separate message — so one intercepted message does not give away both." },
      { question: "The PDF is already password-protected. Can I change the password?", answer: "Unlock it first with the current password, then protect the unlocked copy with the new password." },
      { question: "Is my file or password uploaded?", answer: "No. Encryption runs on your device; salary slips, statements, and agreements stay with you." },
    ],
    sections: [{ heading: "Protect salary slips, statements, and agreements before sharing", paragraphs: ["Banks already send statements with a password; your own documents deserve the same care when they travel over email or messaging apps, where forwarded copies live on. Protect the PDF here, confirm it asks for the password, then share the password separately. Remember that anyone who can open the file can also save an unprotected copy — a password controls who opens it first, not what they do afterwards."] }],
    nextSteps: [
      { href: "/unlock-pdf", label: "Remove a password you know", description: "when a protected file no longer needs one." },
      { href: "/compress-pdf", label: "Compress before protecting", description: "shrink the file first, then add the password last." },
      { href: "/sign-pdf", label: "Sign the PDF first", description: "sign, then protect the signed copy for sharing." },
    ],
    relatedIds: ["unlock-pdf", "sign-pdf", "watermark-pdf"],
  },
  {
    id: "unlock-pdf",
    name: "Unlock PDF (Remove Known Password)",
    shortName: "Unlock PDF",
    href: "/unlock-pdf",
    category: "pdf", categoryLabel: "PDF Tools", icon: "layers",
    tagline: "Remove the password from your own PDF when you know it — bank statements and salary slips, in your browser, no upload.",
    seoIntro: "Remove the opening password from a PDF you own when you know the password — for example a bank statement or salary slip you open every month, or a document you protected yourself and now need to merge, compress, or upload to a portal that rejects protected files. Enter the current password and download an unlocked copy. Everything runs in your browser, so the statement and its password are never uploaded. This is not a password-cracking or recovery tool: without the correct password, the file cannot be opened here.",
    highlights: ["Remove a password you know, permanently", "Bank statements and salary slips stay private", "Unlocked copy works with merge/compress/upload", "No upload, no sign-up"],
    metaTitle: "Unlock PDF — Remove Known Password Free | iLoveSmallPDF",
    metaDescription: "Remove the password from your own PDF when you know it. Free in your browser, no upload. Not a password cracker.",
    keywords: ["unlock pdf online free","remove pdf password known password","unlock bank statement pdf","remove password from pdf no upload"],
    badge: "New",
    howToTitle: "How to Unlock a PDF",
    howToSteps: [
      { title: "Add the protected PDF", description: "Drop the password-protected file. It stays on your device." },
      { title: "Enter its password", description: "Type the exact password that opens the PDF. Check Caps Lock if it is rejected." },
      { title: "Download the unlocked copy", description: "Save the copy and open it once to confirm it no longer asks for a password." },
    ],
    faqs: [
      { question: "Can this recover a forgotten PDF password?", answer: "No. This tool removes a password only when you enter the correct one. It does not guess, crack, or recover passwords. If you have forgotten it, ask the sender for the password or an unlocked copy, or check the hint in the email that delivered the file — banks often use a date of birth or account detail format stated in that email." },
      { question: "Is it legal to unlock a PDF?", answer: "Unlock documents you own or are authorised to open, such as your own statements and files you protected yourself. Do not use it on someone else's protected documents without their permission." },
      { question: "Why unlock a statement at all?", answer: "Portals and other tools often reject password-protected PDFs. An unlocked copy can be merged into an application bundle, compressed to a KB limit, or archived without typing the password every time. Store unlocked copies carefully — they open for anyone who gets the file." },
      { question: "Is my password uploaded or stored?", answer: "No. The password is used in your browser to open the file and is not sent to or stored by our server." },
      { question: "Does unlocking keep form fields and bookmarks?", answer: "Page content is preserved, but interactive form fields, bookmarks, and attachments may not carry into the unlocked copy. For statements and salary slips this rarely matters; check the copy if your document relied on them." },
    ],
    sections: [{ heading: "Unlock, then merge or compress for a form upload", paragraphs: ["Loan, visa, and admission portals frequently ask for months of bank statements as one PDF under a size limit, and protected statements fail both the merge and the upload. Unlock each statement with its password, merge them in order, compress the bundle to the portal limit, and — if the bundle is sensitive — protect the final file with a fresh password before sharing it."] }],
    nextSteps: [
      { href: "/merge-pdf", label: "Merge unlocked statements into one PDF", description: "in date order for a loan or visa bundle." },
      { href: "/compress-pdf", label: "Compress the unlocked PDF to 100KB/200KB", description: "to fit a portal upload limit." },
      { href: "/protect-pdf", label: "Protect the final bundle with a new password", description: "before emailing it anywhere." },
    ],
    relatedIds: ["protect-pdf", "merge-split-compress-pdf", "compress-pdf"],
  },
  {
    id: "fill-pdf-form",
    name: "Fill PDF Form Online",
    shortName: "Fill PDF Form",
    href: "/fill-pdf-form",
    category: "pdf", categoryLabel: "PDF Tools", icon: "file-pen",
    tagline: "Fill the fields of a fillable PDF form — text, checkboxes, dropdowns — then flatten and download, no upload.",
    seoIntro: "Fill in a PDF form that has real form fields — application forms, declarations, bank and office forms — directly in your browser instead of printing, writing by hand, and scanning. The tool lists every field it finds, including text boxes, checkboxes, radio choices, and dropdowns, so you can type answers on a phone or computer, flatten the result so answers cannot be accidentally changed, and download a clean copy for submission. Your answers are never uploaded.",
    highlights: ["Text, checkbox, radio, and dropdown fields", "Flatten option locks answers for submission", "No-fields forms route to the PDF Editor", "No upload, no sign-up"],
    metaTitle: "Fill PDF Form Online Free — No Upload | iLoveSmallPDF",
    metaDescription: "Fill fillable PDF form fields in your browser, flatten, and download. Free, no upload or sign-up.",
    keywords: ["fill pdf form online free","fill pdf form fields","fillable pdf form filler mobile","fill application form pdf no upload"],
    badge: "New",
    howToTitle: "How to Fill a PDF Form",
    howToSteps: [
      { title: "Add the form PDF", description: "Drop the fillable form. The tool lists the fields it finds." },
      { title: "Type your answers", description: "Fill text boxes, tick checkboxes, and pick dropdown or radio options." },
      { title: "Flatten and download", description: "Keep flatten ticked for submission so answers become fixed text, then check every answer in the downloaded copy." },
    ],
    faqs: [
      { question: "The tool says my PDF has no form fields. What now?", answer: "Many forms are flat documents or scans with printed blanks but no fillable fields. Open those in the PDF Editor and use Add Text to type on the blanks, then sign with Sign PDF." },
      { question: "What does flatten mean, and should I use it?", answer: "Flattening turns your answers into fixed page content, so they display identically everywhere and cannot be accidentally edited or lost by a portal that mishandles form fields. Untick it only if the receiver must change the fields again." },
      { question: "Can I sign the form here?", answer: "Signature fields cannot be drawn in this tool. Fill the fields here, download, then add your signature with Sign PDF — or sign first if the form asks for a signature on a flat copy." },
      { question: "Are my answers uploaded?", answer: "No. The form is filled in your browser, which suits forms containing personal, bank, or ID details." },
    ],
    sections: [{ heading: "Fill, sign, compress: the form submission sequence", paragraphs: ["A reliable order for portal submissions is: fill the fields here with flatten on, add your signature with Sign PDF if the form has a signature line, then compress the finished file to the portal's KB limit and re-open it to confirm every answer and the signature are still legible. If the portal rejects protected files, make sure the final copy has no opening password."] }],
    nextSteps: [
      { href: "/sign-pdf", label: "Sign the filled form", description: "draw your signature and add the date." },
      { href: "/compress-pdf", label: "Compress the filled form to 100KB/200KB", description: "to fit the submission limit." },
      { href: "/pdf-editor", label: "Type on a flat form instead", description: "for forms without fillable fields." },
    ],
    relatedIds: ["sign-pdf", "pdf-editor", "protect-pdf"],
  },
  {
    id: "ocr-pdf",
    name: "OCR PDF — Scanned PDF to Text",
    shortName: "OCR PDF",
    href: "/ocr-pdf",
    category: "pdf", categoryLabel: "PDF Tools", icon: "file-pen",
    tagline: "Turn a scanned PDF or photo of a page into editable text — English and Hindi OCR in your browser, no upload.",
    seoIntro: "Convert a scanned PDF, a photo of a printed page, or a JPG/PNG image into editable text with OCR (optical character recognition) that runs in your browser. Choose English, Hindi (Devanagari), or both for mixed pages, pick the pages you need, and copy the recognised text or download it as a .txt file. Your document is never uploaded: on first use your browser downloads the OCR engine and language data (a few MB) and caches the language data, then recognition happens on your device. OCR is a best-effort reading of a picture, not an exact copy — clear, straight, printed pages recognise well, while faint scans, handwriting, tables, and stamps often contain errors, so proofread the result before using it.",
    highlights: ["English, Hindi, or mixed English + Hindi OCR", "Scanned PDFs and JPG/PNG/WebP images", "Page-range selection, editable result, .txt download", "No upload — document stays on your device"],
    metaTitle: "OCR PDF Online Free — Scanned PDF to Text | iLoveSmallPDF",
    metaDescription: "OCR a scanned PDF or image to editable text in English or Hindi, free in your browser. No upload; proofread the result.",
    keywords: ["ocr pdf online free","scanned pdf to text","ocr hindi pdf to text","image to text hindi english","convert scanned pdf to text no upload"],
    badge: "New",
    howToTitle: "How to OCR a Scanned PDF or Image",
    howToSteps: [
      { title: "Add the scan or image", description: "Drop a scanned PDF, a photo of a printed page, or a JPG/PNG/WebP image. Clear, straight, well-lit pages recognise far better than tilted or faint ones." },
      { title: "Choose the language and pages", description: "Pick English, Hindi, or English + Hindi for mixed pages. For a long PDF, enter a page range such as 1-5 — each run covers up to 20 pages." },
      { title: "Run OCR and proofread", description: "Press Run OCR and keep the tab open; each page can take a few seconds to a minute on a phone. Read the result against the original and fix recognition errors in the editable preview." },
      { title: "Copy or download", description: "Copy the corrected text or download it as a .txt file. Paste it into Word or Google Docs if you need a formatted document." },
    ],
    faqs: [
      { question: "How accurate is this OCR?", answer: "It depends mostly on the scan. Clear, straight, printed English pages usually recognise with few errors; Hindi (Devanagari) printed text also works but is more error-prone, especially with conjunct characters, small print, or low resolution. Handwriting, faint photocopies, skewed photos, tables, stamps, and signatures often come out wrong or missing. The tool shows an average recognition confidence, but that is not a guarantee — always proofread names, numbers, and dates against the original." },
      { question: "Is my document uploaded for OCR?", answer: "No. Pages are rendered and recognised in your browser, so scanned ID proofs, certificates, and agreements stay on your device. On first use your browser downloads the OCR engine and the language data you selected (a few MB) from a content-delivery network and caches the language data for next time; those downloads are program code, not your file." },
      { question: "Can it OCR Hindi text?", answer: "Yes — choose Hindi for Devanagari-only pages or English + Hindi for mixed pages such as Hindi notices with English names and numbers. Printed Hindi works best; handwritten Hindi is usually not recognised reliably. Mixed mode is slower and downloads more language data the first time." },
      { question: "Does it create a searchable PDF?", answer: "No. This tool outputs editable plain text you can copy or download as .txt. It does not add an invisible text layer back into the PDF, and it does not preserve layout, tables, or formatting. If your PDF already has selectable text, PDF to Text or PDF to Word will be faster and exact." },
      { question: "How many pages can I OCR at once?", answer: "Up to 20 pages per run, and files up to 50 MB, because recognition uses your device's processor and memory. For a longer document, run it in page-range batches (1-20, 21-40, and so on). A computer browser is usually much faster than a phone for multi-page scans." },
      { question: "Why is some text missing or garbled?", answer: "Common causes are a tilted or shadowed photo, low resolution, very small print, decorative fonts, text over stamps or watermarks, or the wrong language option. Straighten and brighten the scan, rescan at higher resolution if you can, choose the matching language, and try again." },
    ],
    sections: [{ heading: "Scanned certificate, notice, or notes: getting usable text", paragraphs: ["OCR is most useful when the words matter more than the layout: copying a scanned circular into a message, quoting a printed notice, turning photographed class notes into searchable text, or extracting the text of a Hindi document to translate or retype. Scan flat and straight in good light, fill the frame with the page, and choose the language that matches the page. Then proofread — especially roll numbers, dates, amounts, and names, where one wrong character changes the meaning. Keep the original scan as the record copy; the OCR text is a working copy, not a replacement document."] }],
    nextSteps: [
      { href: "/pdf-to-text", label: "Extract text from a text-based PDF instead", description: "faster and exact when text is selectable." },
      { href: "/pdf-to-word", label: "Convert a text-based PDF to Word", description: "when headings and formatting should carry over." },
      { href: "/compress-pdf", label: "Compress the scan for an upload limit", description: "shrink the original PDF to 100KB/200KB." },
    ],
    relatedIds: ["pdf-to-text", "pdf-to-word", "pdf-editor"],
  },
];

export function getToolById(id: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedIds
    .map((id) => getToolById(id))
    .filter((t): t is ToolDefinition => Boolean(t));
}

export const ALL_SITEMAP_ROUTES: string[] = [
  "/",
  "/pdf-editor",
  "/video-compressor",
  "/merge-split-compress-pdf",
  "/merge-pdf",
  "/split-pdf",
  "/compress-pdf",
  "/pdf-image-converter",
  "/images-to-pdf",
  "/pdf-to-jpg",
  "/qr-code-generator",
  "/upi-qr-code-generator",
  "/pdf-to-word",
  "/background-remover",
  "/image-optimizer",
  "/exam-photo-signature-resizer",
  "/invoice-generator",
  "/rotate-pdf",
  "/add-page-numbers-to-pdf",
  "/watermark-pdf",
  "/delete-pdf-pages",
  "/crop-pdf",
  "/pdf-to-text",
  "/image-converter",
  "/sign-pdf",
  "/protect-pdf",
  "/unlock-pdf",
  "/fill-pdf-form",
  "/ocr-pdf",
  "/about",
  "/privacy-policy",
  "/terms",
  "/contact",
  "/disclaimer",
  "/cookie-policy",
];
