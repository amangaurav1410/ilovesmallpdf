import type { ToolPageContent } from "@/components/layout/ToolPageLayout";

export const ALIAS_CONTENT: Record<string, ToolPageContent> = {
  "merge-pdf": {
    intro:
      "Use this page when several PDFs need to become one document in a deliberate order: an application form followed by certificates, invoice pages for one client, or chapters of study notes. Add the files, check the first-page thumbnails and page counts, reorder anything that landed in the wrong place, then download a single PDF. Merging copies the existing pages rather than re-typing them, so it is the right choice when the source files are already correct and only the packaging needs to change. If one file is much larger than the others, merge first and compress the combined result afterwards so you can judge the final size in one place.",
    highlights: [
      "Combine application forms, certificates, invoices, or notes into one PDF",
      "Check thumbnails and page counts before downloading",
      "Reorder files so the final document reads in the intended sequence",
      "Useful before emailing or uploading where only one attachment is accepted",
    ],
    limitations: [
      "Password-protected PDFs need to be unlocked first.",
      "Bookmarks, form fields, and digital signatures may not survive merging; check signed documents carefully.",
      "Very large batches depend on browser memory. Merge in smaller groups if a phone struggles.",
    ],
    howToTitle: "How to merge PDFs in the right order",
    steps: [
      { title: "Add every PDF", description: "Select the files you want to combine. Give them clear names first if the order matters." },
      { title: "Check thumbnails", description: "Confirm each thumbnail and page count matches the document you expected." },
      { title: "Reorder the queue", description: "Drag files or use the arrow controls until the reading order is correct." },
      { title: "Merge and review", description: "Download the combined PDF and page through it once before sending or uploading it." },
    ],
    faqs: [
      { question: "Will merging change the text or layout of my PDFs?", answer: "Merging copies existing pages into a new file, so ordinary text and layout should look the same. Interactive elements such as form fields, links, bookmarks, and signatures are less predictable and should be checked in the result." },
      { question: "Can I merge a scanned PDF with a normal PDF?", answer: "Yes. Scanned pages are simply pages in the combined file. If the scan is very large, compress the merged result afterwards." },
      { question: "What if I added files in the wrong order?", answer: "Reorder them in the queue before merging. If you already downloaded the result, run the merge again with the corrected order rather than trying to edit the combined file page by page." },
      { question: "Is there a maximum number of PDFs?", answer: "There is no account-based cap, but your browser and device memory set the practical limit. Large scans on a phone may need to be merged in batches." },
    ],
    guideHref: "/guides/merge-pdf-files",
    guideLabel: "How to merge PDF files without losing order",
  },
  "split-pdf": {
    intro:
      "Splitting is for the opposite problem: one PDF contains more than the recipient should receive. Extract the pages for a single chapter, separate a signed page from a long agreement, or burst a combined scan into individual pages for renaming and filing. Enter ranges such as 1-3, 5, 8-12 when you need selected sections, or split every page and download the set as a ZIP. Before sharing an extract, open it and confirm that headers, footers, and neighbouring pages do not reveal information you intended to leave out; splitting removes pages, but it does not redact text on the pages you keep.",
    highlights: [
      "Extract selected page ranges such as 1-3, 5, 8-12",
      "Burst every page into separate PDFs in one ZIP",
      "Share only the relevant chapter, invoice, or signed page",
      "Prepare individual pages for renaming or separate uploads",
    ],
    limitations: [
      "Splitting does not redact content on retained pages; use the PDF editor whiteout/redaction tools and verify the result.",
      "Password-protected PDFs must be unlocked first.",
      "A ZIP of many pages can be large; download individual pages if storage is tight.",
    ],
    howToTitle: "How to extract pages from a PDF",
    steps: [
      { title: "Open the PDF", description: "Select the document and note its total page count." },
      { title: "Choose ranges or burst", description: "Enter page ranges for selected sections, or choose every page for a full split." },
      { title: "Create the extract", description: "Run the split and wait for the download options to appear." },
      { title: "Check before sharing", description: "Open the result to confirm the first and last pages and that nothing extra is included." },
    ],
    faqs: [
      { question: "What page-range format should I type?", answer: "Use single pages and hyphenated ranges separated by commas, for example 1-3, 5, 8-12. Page numbers start at 1." },
      { question: "Can I download split pages together?", answer: "Yes. When every page is split, the pages can be downloaded individually or together as a ZIP archive." },
      { question: "Does splitting remove sensitive text from a page?", answer: "No. It only selects pages. Cover or redact sensitive text first, export, and inspect the final file before sharing." },
      { question: "Will the extracted pages keep their size and orientation?", answer: "Page dimensions and orientation are carried into the extract. Always open the result to confirm it looks as expected." },
    ],
    guideHref: "/guides/merge-pdf-files",
    guideLabel: "Merging and organising PDF files",
  },
  "compress-pdf": {
    intro:
      "Compress a PDF when an upload portal, email service, or application form rejects it for size. The biggest savings usually come from scanned pages and photo-heavy documents, because each page can be re-rendered at a lower scale and JPEG quality. Start with the recommended setting, compare the before and after sizes, and open the result to check that small text, stamps, signatures, and QR codes are still readable. Extreme settings are useful for a hard size limit, but they trade away sharpness; grayscale can help document scans where colour carries no meaning. Keep the original file until the smaller version has been accepted.",
    highlights: [
      "Prepare PDFs for upload limits and email attachments",
      "Compare original and compressed sizes before downloading",
      "Use grayscale for document scans where colour is not important",
      "Choose lighter or stronger settings depending on readability",
    ],
    limitations: [
      "Compression re-renders pages, so selectable text, links, and form fields may be lost.",
      "Already-optimised text PDFs may barely shrink.",
      "Check signatures, stamps, QR codes, and small print at 100% zoom before submitting.",
    ],
    howToTitle: "How to compress a PDF for an upload limit",
    steps: [
      { title: "Check the required limit", description: "Note the maximum KB or MB and whether the portal also restricts page count or format." },
      { title: "Start with Recommended", description: "Run the balanced preset first instead of jumping straight to the strongest setting." },
      { title: "Inspect readability", description: "Open the compressed file and check the smallest text and any stamps or signatures." },
      { title: "Adjust if needed", description: "Use a stronger preset or grayscale only if the file is still above the limit." },
    ],
    faqs: [
      { question: "Why did my PDF not get much smaller?", answer: "Text-based PDFs are often already compact. Scans and image-heavy files usually shrink more because their page images can be recompressed." },
      { question: "Will compressed text still be selectable?", answer: "It may not be. Page re-rendering can turn text into part of the page image, so keep the original if searchability or form fields matter." },
      { question: "When should I use grayscale?", answer: "Use it for black-and-white document scans. Avoid it when colour stamps, charts, photographs, or highlighted sections carry meaning." },
      { question: "Which setting is safest for official uploads?", answer: "Use the lightest setting that fits the limit, then verify every page is readable. Do not submit an extreme-compression file without checking it." },
    ],
    guideHref: "/guides/compress-pdf-for-upload",
    guideLabel: "Compress a PDF for upload limits",
  },
  "images-to-pdf": {
    intro:
      "Turn a set of JPG, PNG, or WebP images into one PDF when a form asks for a single document instead of loose photos. This works well for scanned certificates, receipts, handwritten notes, and product photos. Arrange the images in reading order, choose A4 or Letter for predictable printing, or Fit Image when each page should match the picture. Margins help prevent printers from clipping edges, while grayscale can make document photos look cleaner and smaller. Straighten and crop important images before converting; putting a crooked photo into a PDF does not fix the underlying scan.",
    highlights: [
      "Combine certificates, receipts, notes, or photos into one PDF",
      "A4, Letter, and Fit Image page sizes",
      "Margins and orientation controls for printing",
      "Optional grayscale for document-style scans",
    ],
    limitations: [
      "Supported inputs are JPG, PNG, and WebP; convert HEIC images first.",
      "The PDF cannot recover detail missing from a blurry or low-resolution photo.",
      "Check page order and orientation before submitting the combined file.",
    ],
    howToTitle: "How to convert images to one PDF",
    steps: [
      { title: "Add the images", description: "Select JPG, PNG, or WebP files in the order they should appear." },
      { title: "Arrange the pages", description: "Reorder thumbnails and remove duplicates or blank scans." },
      { title: "Choose page settings", description: "Pick A4, Letter, or Fit Image, then set margins and orientation." },
      { title: "Download and check", description: "Open the PDF to confirm no edge, signature, or page is clipped." },
    ],
    faqs: [
      { question: "Can I mix JPG, PNG, and WebP images?", answer: "Yes, the supported formats can be mixed in one batch and converted into a single PDF." },
      { question: "Should I choose A4 or Fit Image?", answer: "Choose A4 or Letter for forms and printing. Choose Fit Image for screenshots or graphics where white borders would look awkward." },
      { question: "Will the PDF make my photos sharper?", answer: "No. It packages the images you provide. Use the clearest originals and avoid screenshots of documents when a direct scan is available." },
      { question: "Can I make the PDF smaller afterwards?", answer: "Yes. If the combined file exceeds an upload limit, run it through the Compress PDF page and check readability again." },
    ],
    guideHref: "/guides/pdf-to-jpg",
    guideLabel: "PDF and image conversion guide",
  },
  "pdf-to-jpg": {
    intro:
      "Convert PDF pages to JPG or PNG when you need an image for a slide, chat message, listing, or a portal that accepts pictures but not PDFs. Choose only the pages you need, then pick a render scale: 1x is compact for screen sharing, while 2x or 3x gives sharper images for presentations and print at the cost of larger files. JPG suits photographs and scans; PNG is better for crisp text, diagrams, and screenshots. Remember that a page image is not the same as the original PDF: text may no longer be selectable, and sensitive details become part of a picture that is easy to forward.",
    highlights: [
      "Export selected pages instead of converting the whole document",
      "JPG for scans and photos, PNG for text and diagrams",
      "Render scales for screen, slides, and print",
      "Download pages individually or as a ZIP",
    ],
    limitations: [
      "Converted images do not preserve selectable text, links, or form fields.",
      "High render scales create large files and can strain phone memory.",
      "Password-protected PDFs may not render until unlocked.",
    ],
    howToTitle: "How to convert PDF pages to JPG or PNG",
    steps: [
      { title: "Open the PDF", description: "Select the document and confirm the page count." },
      { title: "Choose pages", description: "Leave the range blank for all pages or enter a range such as 1-3, 6." },
      { title: "Pick format and scale", description: "Use JPG for photos, PNG for sharp text, and 2x scale for most presentations." },
      { title: "Download the images", description: "Save individual pages or the ZIP, then check sharpness and cropping." },
    ],
    faqs: [
      { question: "JPG or PNG: which should I choose?", answer: "JPG is smaller for photographs and scans. PNG keeps text and line art crisper but usually produces larger files." },
      { question: "What render scale do I need?", answer: "Use 1x for quick sharing, 2x for slides and documents, and 3x only when you need print-level detail." },
      { question: "Can I convert only one page?", answer: "Yes. Enter that page number in the range field instead of converting the entire PDF." },
      { question: "Will links and selectable text remain?", answer: "No. The output is a picture of each page, so keep the original PDF if links or text selection matter." },
    ],
    guideHref: "/guides/pdf-to-jpg",
    guideLabel: "How to convert PDF pages to JPG",
  },
  "exam-photo-signature-resizer": {
    intro:
      "Exam forms often reject a perfectly good photo for one small reason: the file is a few kilobytes too large, the signature is the wrong shape, or the name and date strip is missing. This page focuses on that job. Start with a clear, recent photo and a clean signature on plain paper, choose the target size stated in the official notification, and add a name/date strip only when the instructions ask for it. Download the result and check the face, signature strokes, and text at full size before uploading. Requirements differ between SSC, UPSC, banking, railway, and state exams and can change between cycles, so the notification for your exact post is the source of truth.",
    highlights: [
      "Target common 20KB, 50KB, and 100KB upload limits",
      "Optional name and date-of-photo strip when instructions require it",
      "Resize both photograph and signature in one workflow",
      "Check the final file size before opening the application form",
    ],
    limitations: [
      "Always confirm size, dimensions, background, recency, and name/date rules in the official notification for your exam and cycle.",
      "A tiny KB target can soften facial detail or signature strokes; start from a sharp original.",
      "This tool cannot fix a photo that breaks rules on pose, background, glasses, or head covering.",
    ],
    howToTitle: "How to prepare an exam photo and signature",
    steps: [
      { title: "Read the official instructions", description: "Note the exact KB range, dimensions, background, and whether name/date must appear." },
      { title: "Upload a clear original", description: "Use a recent, well-lit photo and a signature written clearly on plain paper." },
      { title: "Set the target size", description: "Choose the required KB cap and add the name/date strip only if instructed." },
      { title: "Verify before uploading", description: "Check file size, face visibility, signature clarity, and spelling of the name and date." },
    ],
    faqs: [
      { question: "Should every SSC or UPSC photo include name and date?", answer: "Only when the current official instructions say so. Requirements vary by exam and cycle, so do not add a strip automatically." },
      { question: "Why does my signature look faint after resizing?", answer: "Thin pen strokes can disappear at small sizes. Rewrite it larger with a dark pen on plain white paper, photograph it straight-on, and try again." },
      { question: "What if the form still rejects the file?", answer: "Recheck the exact KB range, format, dimensions, and filename rules in the notification. A file can be under the maximum but below a stated minimum." },
      { question: "Can I use the same resized photo for every exam?", answer: "Not safely. Different exams set different sizes and photo rules, so prepare and verify a version for each application." },
    ],
    guideHref: "/guides/ssc-photo-signature-size",
    guideLabel: "SSC photo and signature preparation guide",
  },
};
