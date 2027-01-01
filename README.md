# ilovesmallpdf

**iLoveSmallPDF** (`https://ilovesmallpdf.in`) is an independent, browser-based web utility suite built with Next.js (App Router), TypeScript, and Tailwind CSS. Tools are designed to process files in the browser rather than uploading them to the site server, with **no login** and **no added watermarks**. The background remover may download AI model files on first use.

## Included Tools (22 Primary + SEO Aliases)

1. **PDF Editor (`/pdf-editor`)** — Edit existing PDF text inline with a close font-family match, bold/italic weight, size, ink color & sampled background cover color (`pdfjs-dist` + `pdf-lib`), plus Find & Replace, page thumbnails, signatures, whiteout/redact, highlights, image stamps, resize handles, and page rotation.
2. **Video Compressor (`/video-compressor`)** — Hardware-accelerated browser compression for MP4/WebM/MOV via Canvas, Web Audio, and `MediaRecorder` with WhatsApp (480p), Balanced (720p), HD (1080p), Ultra Compact (360p), custom bitrate/FPS, audio toggle, and clip trimming.
3. **Merge, Split & Compress PDF (`/merge-split-compress-pdf`, `/merge-pdf`, `/split-pdf`, `/compress-pdf`)** — Visual merge thumbnails & reorder, range/burst split to ZIP (`jszip`), and Light/Recommended/Extreme/Custom compression with Grayscale mode.
4. **PDF ↔ Image Converter (`/pdf-image-converter`, `/images-to-pdf`, `/pdf-to-jpg`)** — JPG/PNG/WebP → PDF (A4/Letter/Fit Image, grayscale, margins) and PDF → JPG/PNG with page range filter & ZIP download.
5. **Static QR Code Generator (`/qr-code-generator`)** — URL, UPI, WhatsApp, Wi-Fi, vCard, and Email QR codes with color themes, center logo upload, bottom frame label, and PNG (1024px) / SVG exports.
6. **AI Background Remover (`/background-remover`)** — Client-side WASM/ONNX segmentation (`@imgly/background-removal`) with before/after slider, solid colors, studio gradients, export aspect ratios, clipboard copy & PNG download.
7. **Image Optimizer & Exam Photo/Signature Resizer (`/image-optimizer`, `/exam-photo-signature-resizer`)** — Batch multi-image optimization with ZIP export, social presets, binary-search target KB cap compressor (20KB, 50KB, 100KB, custom), and SSC/exam Name & Date of Photo (DOP) stamp strip.
8. **Invoice Generator (`/invoice-generator`)** — GST-ready A4 invoices with 5 accent themes, logo & authorized signature upload, HSN/SAC column toggle, CGST/SGST split, status badges, `localStorage` auto-save, `html2canvas-pro` + `jspdf` export, and `@media print` styling.
9. **PDF to Word (`/pdf-to-word`)** — Browser-side PDF text extraction to an editable DOCX (paragraph/heading reconstruction); scanned PDFs without a text layer need OCR and show an honest error.
10. **UPI QR Code Generator (`/upi-qr-code-generator`)** — Dedicated shop page for UPI payment QR codes with PAY WITH UPI frame, fixed/open amount guidance, print/poster use, and safety FAQs.
11. **Rotate PDF (`/rotate-pdf`)** — Rotate all or selected pages 90°/180° to fix sideways scans.
12. **Add Page Numbers (`/add-page-numbers-to-pdf`)** — Position/format/start/skip-cover page numbering.
13. **Watermark PDF (`/watermark-pdf`)** — Diagonal DRAFT/CONFIDENTIAL text watermark with opacity/size.
14. **Delete PDF Pages (`/delete-pdf-pages`)** — Remove pages by number/range (keeps at least one page).
15. **Crop PDF (`/crop-pdf`)** — Trim scan margins 5%–30% via crop box (hides, does not securely delete, cropped-out content).
16. **PDF to Text (`/pdf-to-text`)** — Extract selectable text to editable preview, copy, or .txt download; scans need OCR.
17. **Image Converter (`/image-converter`)** — JPG/PNG/WebP conversion, batch + ZIP.
18. **Sign PDF (`/sign-pdf`)** — Dedicated signing page reusing the editor signature pen (visible signature, not a DSC digital signature).
19. **Protect PDF (`/protect-pdf`)** — AES-256 password encryption in the browser (`@cantoo/pdf-lib`, dynamically imported).
20. **Unlock PDF (`/unlock-pdf`)** — Remove a known PDF password; not a password cracker/recovery tool.
21. **Fill PDF Form (`/fill-pdf-form`)** — Fill AcroForm fields (text/checkbox/radio/dropdown) with flatten option.
22. **OCR PDF (`/ocr-pdf`)** — English/Hindi OCR of scanned PDFs and images to editable text (`tesseract.js`, dynamically imported only on this route; engine + language data download from jsDelivr on first use, document never uploaded). Plain-text output only — not a searchable PDF; accuracy limits stated on-page.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run start
```

## AdSense readiness and deployment checklist

Implemented in the `adsense-mobile-fixes` work:

- Non-affiliation disclaimer in the footer, About, Terms, Disclaimer, and legal pages. The iLoveSmallPDF name remains a brand-confusion/trademark risk despite this mitigation; obtain independent legal advice before investing heavily in traffic or branding.
- Unique editorial content for alias tool pages, honest tool limitations, softened claims, Disclaimer and Cookie Policy pages, cookie notice, custom 404, guides section, sitemap/robots updates, and a mobile-only bottom tools bar with safe-area spacing.
- Ad placeholders are hidden by default. `AdSlot` renders only when `NEXT_PUBLIC_ADSENSE_ENABLED=true`, a real `ca-pub-...` publisher ID and real numeric slot IDs are configured, and the visitor has accepted optional cookies in the site notice.

Before applying for AdSense, the owner must still:

1. Replace the operator placeholders in About/Terms with the legal operator name, city/country, monitored contact details, and governing-law jurisdiction after local advice.
2. Confirm the contact form mailto flow (to ilovesmallpdfs@gmail.com) works on real devices.
3. Add the site to Google Search Console, submit `https://ilovesmallpdf.in/sitemap.xml`, confirm indexing, and build genuine organic traffic. Do not buy invalid traffic or click your own ads.
4. Test every tool end to end on real Android and iPhone devices with synthetic files, including large/corrupt/password-protected files, downloads, background-remover model download, and video codec support.
5. Confirm DNS and hosting: apex domain over HTTPS, `www` resolving to the host so the Next.js host redirect can send it to the apex, and no duplicate deployment serving stale content.
6. After AdSense approval only: create real ad units, set the environment variables below in the hosting provider, add `public/ads.txt` (or the host equivalent) containing the exact line Google provides for the real publisher ID, enable Google's certified consent/CMP settings for EEA/UK/Switzerland where required, and check ad placement is separated from upload/download controls with reserved space to avoid layout shift.

```env
NEXT_PUBLIC_ADSENSE_ENABLED=true
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-REAL_PUBLISHER_ID
NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL=REAL_SLOT_ID
NEXT_PUBLIC_ADSENSE_SLOT_RECTANGLE=REAL_SLOT_ID
NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR=REAL_SLOT_ID
```

Do not commit a fake `ads.txt`, fake publisher ID, or placeholder slot IDs. Earnings depend on traffic, geography, advertiser demand, and policy compliance; no revenue is guaranteed.

## Search Console & Analytics

Search Console (URL-prefix property `https://ilovesmallpdf.in/`) and Google Analytics 4 (property `ilovesmallpdf.in`, Asia/Kolkata, INR, Measurement ID `G-1G8DJBBE2T`) were created under ilovesmallpdfs@gmail.com on 25 December 2026. The public IDs are defaults in `lib/site-config.ts`, so no Vercel environment step is needed; `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` can override them. Google Analytics 4 loads only after a visitor accepts optional cookies. After deploying, verify ownership in Search Console (HTML-tag method) and submit `https://ilovesmallpdf.in/sitemap.xml`.
