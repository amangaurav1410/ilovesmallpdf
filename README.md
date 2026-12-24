# ilovesmallpdf

**iLoveSmallPDF** (`https://ilovesmallpdf.in`) is a 100% client-side, privacy-first web utility suite built with Next.js (App Router), TypeScript, and Tailwind CSS. Every tool runs directly in the browser with **zero server file uploads**, **zero login**, and **no watermarks**.

## Included Tools (8 Primary + SEO Aliases)

1. **PDF Editor (`/pdf-editor`)** — Edit existing PDF text inline with matched font family, bold/italic weight, size, ink color & sampled background cover color (`pdfjs-dist` + `pdf-lib`), plus Find & Replace, page thumbnails, signatures, whiteout/redact, highlights, image stamps, resize handles, and page rotation.
2. **Video Compressor (`/video-compressor`)** — Hardware-accelerated browser compression for MP4/WebM/MOV via Canvas, Web Audio, and `MediaRecorder` with WhatsApp (480p), Balanced (720p), HD (1080p), Ultra Compact (360p), custom bitrate/FPS, audio toggle, and clip trimming.
3. **Merge, Split & Compress PDF (`/merge-split-compress-pdf`, `/merge-pdf`, `/split-pdf`, `/compress-pdf`)** — Visual merge thumbnails & reorder, range/burst split to ZIP (`jszip`), and Light/Recommended/Extreme/Custom compression with Grayscale mode.
4. **PDF ↔ Image Converter (`/pdf-image-converter`, `/images-to-pdf`, `/pdf-to-jpg`)** — JPG/PNG/WebP → PDF (A4/Letter/Fit Image, grayscale, margins) and PDF → JPG/PNG with page range filter & ZIP download.
5. **Static QR Code Generator (`/qr-code-generator`)** — URL, UPI, WhatsApp, Wi-Fi, vCard, and Email QR codes with color themes, center logo upload, bottom frame label, and PNG (1024px) / SVG exports.
6. **AI Background Remover (`/background-remover`)** — Client-side WASM/ONNX segmentation (`@imgly/background-removal`) with before/after slider, solid colors, studio gradients, export aspect ratios, clipboard copy & PNG download.
7. **Image Optimizer & Exam Photo/Signature Resizer (`/image-optimizer`, `/exam-photo-signature-resizer`)** — Batch multi-image optimization with ZIP export, social presets, binary-search exact KB cap compressor (20KB, 50KB, 100KB, custom), and SSC/exam Name & Date of Photo (DOP) stamp strip.
8. **Invoice Generator (`/invoice-generator`)** — GST-ready A4 invoices with 5 accent themes, logo & authorized signature upload, HSN/SAC column toggle, CGST/SGST split, status badges, `localStorage` auto-save, `html2canvas-pro` + `jspdf` export, and `@media print` styling.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run start
```

## AdSense Configuration

Ad slots are controlled via `lib/ads.ts` (fixed minimum heights prevent CLS). Set these environment variables when AdSense is approved:

```env
NEXT_PUBLIC_ADSENSE_ENABLED=true
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL=0000000001
NEXT_PUBLIC_ADSENSE_SLOT_RECTANGLE=0000000002
NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR=0000000003
```
