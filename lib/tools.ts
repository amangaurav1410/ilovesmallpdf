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
        question: "Are exported PDFs watermark-free?",
        answer:
          "Exports do not add a watermark and no account is required. Very large PDFs still depend on device memory.",
      },
    ],
    nextSteps: [
      { href: "/pdf-to-word", label: "Convert the PDF to editable Word", description: "when you need to rewrite the text rather than patch it." },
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
      "Free AI Background Remover Online | iLoveSmallPDF",
    metaDescription:
      "Remove image backgrounds in your browser with on-device AI. Add solid colours or studio gradients and export square or passport-size PNGs.",
    keywords: [
      "free background remover",
      "remove bg online free no upload",
      "ai background remover browser",
      "passport photo white background maker",
      "transparent png generator",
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
          "Not directly. A scan is a picture of text with no selectable text layer, so conversion needs OCR (optical character recognition), which this tool does not run. It will tell you when a PDF has no extractable text instead of giving you an empty document.",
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
  "/about",
  "/privacy-policy",
  "/terms",
  "/contact",
  "/disclaimer",
  "/cookie-policy",
];
