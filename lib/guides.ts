export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  category: string;
  published: string;
  updated: string;
  toolHref: string;
  toolLabel: string;
  intro: string[];
  sections: GuideSection[];
  steps: string[];
  checklist: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: "ssc-photo-signature-size",
    title: "SSC Signature Size 10KB–20KB: Photo Is Captured Live",
    description:
      "Recent SSC notices capture your photo live, so the signature (JPG, 10KB–20KB) is the file you upload. Prepare it cleanly and verify the current notification.",
    category: "Exam forms",
    published: "2026-12-25",
    updated: "2026-12-27",
    toolHref: "/exam-photo-signature-resizer",
    toolLabel: "SSC Signature Resizer (10KB–20KB)",
    intro: [
      "The biggest SSC upload change in recent cycles: the photograph is captured live during application — through your webcam or the mySSC app — rather than uploaded as a file. The file you still prepare and upload is your signature, commonly JPG between 10KB and 20KB. Pages that tell you to resize an SSC photo to 20KB–50KB with a name-and-date strip are describing older cycles and can waste your time or, worse, send you into the form with the wrong preparation.",
      "Requirements can still differ by examination and cycle, so treat the official notification for your exact post as the source of truth. This guide leads with the signature, then covers live photo capture so you are ready for both.",
    ],
    sections: [
      {
        heading: "Signature first: the file you actually upload",
        paragraphs: [
          "Sign with a dark pen on plain white paper, larger than you would sign a small form, then photograph or scan it straight-on in even light and crop closely without cutting strokes. Resize it into the range your notification states — commonly 10KB to 20KB in JPG format — and check it at full size: every main stroke should stay visible and the background should show no ruled lines, fingers, or desk edges.",
          "If the resized signature looks faint, rewrite it bolder rather than sharpening a poor scan repeatedly. Thin blue lines are the first thing small-KB compression erases.",
        ],
        bullets: ["Format: JPG/JPEG (confirm in notification)", "Signature size: commonly 10KB–20KB", "Dark pen, plain white paper, straight-on scan", "Crop tight, keep every stroke"],
      },
      {
        heading: "Live photo capture: be ready before you start the form",
        paragraphs: [
          "Because the photograph is captured during application, prepare your setup instead of a file: a plain, light background, even light on your face, and a working webcam or the mySSC app on your phone. Remove caps and sunglasses, keep your face straight and fully visible, and follow any instruction in the notice about glasses or head coverings.",
          "Do not start the application in a dark room at the deadline. A rejected live capture costs more time than a rejected upload because you have to redo it inside the form session.",
        ],
      },
      {
        heading: "Read the notification before resizing anything",
        paragraphs: [
          "Write down five things from the official instructions: permitted format, minimum and maximum file size, pixel dimensions if stated, background and recency rules, and whether the photograph must show the candidate name and date of photograph. Also note signature dimensions and size separately; photo and signature limits are not always identical.",
          "If the portal instructions and an old blog post disagree, follow the portal and notification for your cycle. Screenshots from a previous year are useful for understanding the process, but they are not authority for the current form.",
        ],
        bullets: ["Format: usually JPG/JPEG, but confirm", "Photo KB range and dimensions", "Signature KB range and dimensions", "Name/date strip: required, optional, or not wanted", "Background, pose, glasses, and recency rules"],
      },
      {
        heading: "Start with a photo that already looks right",
        paragraphs: [
          "Compression cannot repair a blurred face, harsh shadow, tilted head, or busy background. Use a recent, straight-on photograph with even light and the background specified in the instructions. Keep the original file untouched and resize a copy, so you can start again if the first attempt becomes soft.",
          "Crop before compressing. If the frame includes a large amount of wall or clothing, the face occupies fewer pixels and looks smaller after resizing. A sensible crop gives the compressor more of its limited file size to spend on facial detail.",
        ],
      },
      {
        heading: "Name, date, and the final preview",
        paragraphs: [
          "Add a name and date strip only when the current instructions require it. When required, spell the name exactly as it appears in the application and use the date format requested. A correct file size cannot compensate for a misspelled name.",
          "After uploading, use the form preview rather than assuming success. Confirm the face is not stretched, the signature is legible, and the correct files were not swapped. Download or screenshot the final application summary where the portal allows it, and keep the original and resized files until the examination process is complete.",
        ],
      },
      {
        heading: "Keep a submission folder",
        paragraphs: [
          "Save the notification PDF, original photo, original signature scan, resized uploads, and final application acknowledgement together. If a correction window opens or a document is questioned later, you can show exactly which files were submitted and recreate them from the originals. Name files with the exam and year rather than leaving them as IMG_2041 or final-final-2. This small habit also prevents accidentally uploading a photograph prepared for a different recruitment.",
        ],
      }
    ],
    steps: [
      "Open the official SSC notification and confirm: live photo capture, and the exact signature KB range.",
      "Prepare a plain background and good light for the live photo capture.",
      "Choose a clear recent photo and rewrite the signature boldly if the scan is faint.",
      "Crop both images before setting the KB target in the resizer.",
      "Add name/date only if the current instructions require it, then download the resized files.",
      "Check file sizes and open both images at full size before uploading.",
      "Review the portal preview carefully before final submission.",
    ],
    checklist: ["Official size and dimension rules checked", "Face clear and correctly cropped", "Signature strokes visible", "Name spelling and date verified if used", "Portal preview inspected"],
    faqs: [
      { question: "Do I still need to upload a photograph for SSC?", answer: "Recent SSC notices capture the photograph live during application (webcam or mySSC app), and the signature is uploaded as a file. Confirm in the notification for your post and cycle before preparing anything." },
      { question: "What size should my SSC signature file be?", answer: "Commonly JPG between 10KB and 20KB. Use the exact range in your notification, resize into it, and check the strokes at full size before uploading." },
      { question: "Can I use the same SSC photo for another exam?", answer: "Only if the other exam has identical rules and the photo is still recent enough. Prepare a separate copy whenever dimensions, KB limits, or name/date requirements differ." },
      { question: "What if my file is below the minimum KB size?", answer: "Some forms set both minimum and maximum sizes. Start from a higher-quality original or use a larger target so the final file falls inside the stated range." },
      { question: "Should I compress until the smallest possible size?", answer: "No. Aim inside the permitted range while preserving clarity. Excessive compression can make the face or signature hard to verify." },
    ],
    related: ["upsc-photo-size", "ibps-bank-exam-photo", "resize-signature-under-kb"],
  },
  {
    slug: "upsc-photo-size",
    title: "UPSC Photo & Signature Size: KB Targets and Clarity Checks",
    description:
      "Prepare UPSC photo (commonly up to 100KB) and signature (commonly up to 50KB) uploads: official instructions first, then cropping, KB targets, and preview checks.",
    category: "Exam forms",
    published: "2026-12-25",
    updated: "2026-12-27",
    toolHref: "/exam-photo-signature-resizer",
    toolLabel: "Exam Photo & Signature Resizer",
    intro: [
      "UPSC applications deserve extra care because a photograph is not just an upload field; it becomes part of the candidate record used through later stages. A distorted crop, outdated image, or illegible signature can create avoidable questions even when the form initially accepts the file.",
      "The exact technical requirements belong in the current UPSC notification and application instructions. This guide gives a reliable preparation method around those requirements, without pretending that last cycle's dimensions will never change.",
    ],
    sections: [
      {
        heading: "Use the current notification as the specification",
        paragraphs: [
          "Before opening a resizer, record the permitted format, file-size range, dimensions, background, and any instruction about name or date on the photograph. Do the same for the signature. If the application portal gives a more specific instruction during upload, pause and reconcile it with the notification rather than guessing.",
          "Keep a note of the values beside the files. That prevents a common error: preparing a photograph for one examination and then uploading it to another with a different limit.",
        ],
      },
      {
        heading: "Choose recognisability over glamour",
        paragraphs: [
          "The photograph should look like you on an ordinary day. Face the camera, keep the head straight, use even lighting, and avoid heavy filters or beauty modes. A plain background helps both human review and compression, because the file does not waste detail on objects behind you.",
          "Crop with headroom rather than cutting tightly at the forehead or chin. If the instructions specify a proportion, crop to that shape before compressing so the face is not stretched by the portal.",
        ],
      },
      {
        heading: "Compress in small steps",
        paragraphs: [
          "Start from the highest-quality original and set the target required by the form. If the result looks soft, return to the original and adjust crop or quality rather than repeatedly compressing the already-compressed copy. Each generation can remove more detail.",
          "Check eyes, hairline, and facial edges at full size. A file that looks acceptable as a thumbnail may be visibly blocky in the application preview.",
        ],
      },
      {
        heading: "Signature and final submission checks",
        paragraphs: [
          "Write the signature clearly with a dark pen on plain paper. Avoid signing over printed lines. Crop closely, resize to the stated target, and confirm that the signature remains recognisable rather than a grey smudge.",
          "At submission, compare the preview with your identity document details. Confirm the photograph and signature are in the correct fields, then save the application summary and the exact uploaded files for future reference.",
        ],
      },
      {
        heading: "Do not leave uploads to the final hour",
        paragraphs: [
          "Application portals slow down near deadlines, and a rejected photograph is much harder to fix when the session keeps timing out. Prepare and verify the photo and signature before filling the full form. Keep the files on the device you will use for submission, not only in a chat thread or cloud folder that may require another login. Early preparation also leaves time to retake a photograph if the preview reveals a background or cropping problem.",
        ],
      }
    ],
    steps: [
      "Record current UPSC photo and signature requirements from official instructions.",
      "Select a recent, straight-on, evenly lit photograph.",
      "Crop to the required proportion before resizing.",
      "Set the KB target and download a copy; keep the original unchanged.",
      "Prepare and check the signature separately.",
      "Inspect the application preview before final submission.",
    ],
    checklist: ["Current notification checked", "Photo recent and recognisable", "No stretching or heavy filter", "Signature legible", "Uploaded files saved with application summary"],
    faqs: [
      { question: "Can I add name and date to a UPSC photo?", answer: "Only if the current instructions require or permit it. Do not copy a format from another exam without checking." },
      { question: "Why does my face look stretched in the preview?", answer: "The image proportion probably differs from the preview frame. Crop to the instructed proportion before resizing instead of forcing width and height independently." },
      { question: "What should I do if the portal rejects a file that looks correct?", answer: "Recheck format, minimum and maximum KB, dimensions, and filename. Then recreate the file from the original rather than repeatedly editing the rejected copy." },
    ],
    related: ["ssc-photo-signature-size", "resize-signature-under-kb", "ibps-bank-exam-photo"],
  },
  {
    slug: "ibps-bank-exam-photo",
    title: "IBPS Photo 20KB–50KB (200×230) & Signature 140×60 Checklist",
    description:
      "IBPS-style uploads commonly ask for a 200×230 photo at 20KB–50KB and a 140×60 signature. Verify current rules, then prepare files that pass the preview.",
    category: "Exam forms",
    published: "2026-12-25",
    updated: "2026-12-27",
    toolHref: "/exam-photo-signature-resizer",
    toolLabel: "IBPS Photo & Signature Resizer",
    intro: [
      "Bank examination portals often ask for a photograph, signature, and sometimes additional declarations or documents. Each upload can have its own dimensions and file-size range. Treating them as one generic 'exam photo' is where mistakes begin.",
      "IBPS and individual bank notifications should be read for the exact post and cycle. The workflow below helps you prepare clean files once those official values are known.",
    ],
    sections: [
      {
        heading: "Separate every upload requirement",
        paragraphs: [
          "Make a small table for photograph, signature, and any other document. Note format, dimensions, minimum and maximum KB, background, and whether text such as name or date is required. This takes two minutes and prevents uploading a signature-sized image into the photograph field.",
          "Pay attention to minimum sizes. Candidates often focus only on getting below a maximum, then discover the portal also rejects a file that is too small or too low in dimensions.",
        ],
      },
      {
        heading: "Photograph quality and background",
        paragraphs: [
          "Use a recent colour photograph if instructed, with a plain background and even light. Avoid sunglasses, heavy shadows, group-photo crops, and filters that change skin tone or facial features. The goal is identification, not a social-media profile picture.",
          "Crop before compression and keep the head and shoulders framed as instructed. If the background must be light or white, do not rely on a cream wall appearing white after compression.",
        ],
      },
      {
        heading: "Signature and handwritten declarations",
        paragraphs: [
          "Sign in dark ink on plain white paper and scan straight-on. For a handwritten declaration, write legibly, keep the whole text inside the frame, and check that no line is cut off. A declaration photographed at an angle can be hard to read even when the KB size is correct.",
          "Resize each document to its own target. A declaration usually needs more detail than a signature, so using the signature target for a full page of handwriting can make it unreadable.",
        ],
      },
      {
        heading: "Preview like an examiner",
        paragraphs: [
          "Open every uploaded file from the portal preview if possible. Ask simple questions: Is this clearly me? Can the signature be read? Is any text cropped? Did the portal stretch the image? If the answer is uncomfortable, replace the file before final submission.",
          "Keep the final versions in a folder named for the exam and year. Reusing them later is easier when you know exactly which rules they were prepared for.",
        ],
      },
      {
        heading: "Filename discipline helps",
        paragraphs: [
          "Rename final uploads clearly, for example ibps-po-2026-photo.jpg and ibps-po-2026-signature.jpg, unless the portal requires a specific filename. Clear names reduce the risk of selecting a declaration instead of a signature when several similar images sit in the downloads folder. After submission, keep those exact files with the application printout so later document verification starts from the same versions.",
        ],
      },
      {
        heading: "One last check",
        paragraphs: ["If the portal offers a correction or edit window, do not treat it as permission to submit carelessly. Correction facilities can be limited to certain fields, charge a fee, or close earlier than expected. The safest submission is the one you would be comfortable defending without any later edit: correct photograph, legible signature, complete declaration, and a saved acknowledgement showing the final details."],
      }
    ],
    steps: [
      "List requirements for photo, signature, and any declaration separately.",
      "Prepare a clear photo with the instructed background.",
      "Scan the signature and declaration straight-on in dark ink.",
      "Resize each file to its own KB and dimension target.",
      "Open final files at full size and check readability.",
      "Review every portal preview before submitting.",
    ],
    checklist: ["Each upload checked separately", "Minimum and maximum KB respected", "Declaration fully visible if required", "No stretched preview", "Final files archived by exam and year"],
    faqs: [
      { question: "Are IBPS photo rules identical for every bank exam?", answer: "Do not assume so. Read the notification for the specific recruitment and cycle, including any separate document uploads." },
      { question: "Can I photograph a declaration with my phone?", answer: "Yes if it is straight, evenly lit, fully framed, and legible after resizing. A scanner is preferable when available." },
      { question: "What if the signature background looks grey?", answer: "Rescan on plain white paper in better light and crop closely. Avoid aggressive brightness edits that erase thin strokes." },
    ],
    related: ["ssc-photo-signature-size", "upsc-photo-size", "resize-signature-under-kb"],
  },
  {
    slug: "resize-signature-under-kb",
    title: "How to Resize a Signature Under a KB Limit Without Losing the Strokes",
    description:
      "Scan, crop, and compress a signature for exam and application forms while keeping pen strokes dark, complete, and legible.",
    category: "Exam forms",
    published: "2026-12-25",
    updated: "2026-12-25",
    toolHref: "/exam-photo-signature-resizer",
    toolLabel: "Exam Photo & Signature Resizer",
    intro: [
      "A signature file has very little room for error. It must be small enough for the portal, large enough to meet any minimum, correctly proportioned, and still recognisable. Thin pen strokes are usually the first detail lost when a scan is compressed carelessly.",
      "The solution begins before software: write a stronger signature, capture it cleanly, crop away empty paper, and only then set the KB target from the official instructions.",
    ],
    sections: [
      {
        heading: "Write for the scanner, not for a cheque book",
        paragraphs: [
          "Use a dark black or blue pen on plain white paper. Sign larger than usual and avoid extremely fine lines. Do not sign over ruled paper, printed text, or a textured desk. If your normal signature contains a light flourish, make sure that flourish is still visible without pressing so hard that the paper tears.",
          "Write two or three versions and choose the clearest. Keep the chosen signature consistent with the one you can reproduce when asked.",
        ],
      },
      {
        heading: "Capture straight and crop tightly",
        paragraphs: [
          "Place the paper flat, hold the phone parallel to it, and avoid shadows from your hand. Crop to a small margin around the signature. Empty white space consumes dimensions and can make the actual signature appear tiny in the portal preview.",
          "If the form specifies pixel dimensions, crop to that proportion before resizing. Stretching a signature to fit a box can distort it and make comparison harder.",
        ],
      },
      {
        heading: "Compress once from the best original",
        paragraphs: [
          "Set the target KB value from the instructions and create the resized copy from the clean original. If the result is faint, do not repeatedly compress it. Return to the original, improve contrast or crop, and export again.",
          "Check both maximum and minimum file size. A signature under a maximum limit can still fail if the portal expects a minimum number of kilobytes or pixels.",
        ],
      },
      {
        heading: "Inspect at the size a reviewer will see",
        paragraphs: [
          "Open the final image at full size and then view it small. The main strokes, dots, and underline should remain visible in both views. Check that no stroke touches the edge or is cut off.",
          "Keep the original scan and final upload together. If a later form uses a different limit, create a fresh version from the original rather than enlarging the small file.",
        ],
      },
      {
        heading: "When to rewrite instead of editing",
        paragraphs: [
          "If the signature contains broken strokes, grey patches, ruled lines, or a shadow across the name, rewriting is faster and safer than digital repair. Editing can make a signature look different from the one you naturally produce. A fresh signature in dark ink on plain paper, captured straight-on, usually compresses better and remains easier to compare at document verification.",
        ],
      },
      {
        heading: "One last check",
        paragraphs: ["Keep the signature consistent across the application, admit card, attendance sheet, and later verification. A dramatically different style can create unnecessary questions even when the file is technically perfect. The goal is not to design a new signature for the form; it is to capture the signature you naturally use in a clean, legible, correctly sized image."],
      }
    ],
    steps: [
      "Check the official format, dimensions, and KB range.",
      "Write a large, dark signature on plain white paper.",
      "Scan or photograph it straight-on without shadows.",
      "Crop closely while keeping a small margin.",
      "Resize once from the original to the target KB.",
      "Inspect strokes at full size and in the portal preview.",
    ],
    checklist: ["Dark, complete pen strokes", "Plain background", "Correct proportion", "Inside minimum and maximum KB", "No cropped flourish or dot"],
    faqs: [
      { question: "Why did my signature become grey?", answer: "The original may have thin strokes, shadows, or a coloured background. Rewrite with a darker pen and capture in even light before resizing again." },
      { question: "Can I increase contrast?", answer: "A modest adjustment can help, but excessive contrast can erase fine strokes or create jagged edges. A better original scan is safer." },
      { question: "Should the signature fill the whole image?", answer: "It should be prominent with a small margin. Too much empty paper makes it look tiny; touching the edges risks cropping." },
    ],
    related: ["ssc-photo-signature-size", "upsc-photo-size", "ibps-bank-exam-photo"],
  },
  {
    slug: "gst-invoice-basics",
    title: "GST Invoice Basics for Freelancers and Small Businesses in India",
    description:
      "Understand the practical fields on a GST invoice, CGST/SGST versus IGST, HSN/SAC codes, totals, signatures, and checks before sending.",
    category: "Business",
    published: "2026-12-25",
    updated: "2026-12-25",
    toolHref: "/invoice-generator",
    toolLabel: "GST Invoice Generator",
    intro: [
      "A clean invoice does two jobs: it asks for payment clearly and creates a record that you and your client can reconcile later. For GST-registered businesses, the details also need to support tax reporting. A template can format those details, but it cannot decide whether tax applies or which rate and place-of-supply treatment are correct.",
      "Use this guide as a practical checklist, then confirm current requirements with official GST guidance or a qualified accountant for your type of supply.",
    ],
    sections: [
      {
        heading: "Start with identity and invoice control details",
        paragraphs: [
          "Include your business name, address, GSTIN where applicable, contact details, a unique invoice number, and the invoice date. Add the client's legal or business name, billing address, and GSTIN when they provide one. Consistent names and numbers make payment follow-up and accounting much easier.",
          "Keep a numbering sequence you can explain. If you cancel or replace an invoice, retain a record rather than silently reusing the same number for a different sale.",
        ],
        bullets: ["Supplier and recipient details", "GSTINs where applicable", "Unique invoice number and date", "Place of supply where required", "Payment terms and due date"],
      },
      {
        heading: "Describe what was supplied",
        paragraphs: [
          "Each line item should say what was sold or done, quantity, unit price, discount, taxable value, and tax rate. Add HSN codes for goods or SAC codes for services when required. Vague descriptions such as 'services' create questions during payment approval and audit.",
          "For project work, reference the period, milestone, purchase order, or deliverable. That context helps the client's accounts team match the invoice to approval records.",
        ],
      },
      {
        heading: "CGST/SGST, IGST, and totals",
        paragraphs: [
          "In broad terms, intra-state supplies commonly split GST into CGST and SGST, while inter-state supplies commonly use IGST. The correct treatment depends on the place of supply and the nature of the transaction, so do not choose solely from the client's postal address without checking the rules.",
          "Review arithmetic line by line: taxable value, discount treatment, tax amount, rounding, and grand total. If amounts in words are shown, ensure they match the numeric total.",
        ],
      },
      {
        heading: "Before you send it",
        paragraphs: [
          "Check bank details character by character, especially account number, IFSC, and UPI ID. Fraudulent invoice alteration is a real risk, so clients should verify changed bank details through a known contact channel.",
          "Save the final PDF with your accounting records and keep supporting contracts, delivery proof, and payment confirmation. A signature or authorised signatory block can be included where your business practice requires it, but it does not replace correct tax information.",
        ],
      },
      {
        heading: "Payment terms and follow-up",
        paragraphs: [
          "State the due date, accepted payment methods, and any late-payment terms agreed with the client. When payment arrives, match it to the invoice number and record the date and transaction reference. If only part is paid, record the balance rather than marking the invoice fully paid. Clear payment administration prevents awkward follow-up and makes year-end reconciliation far easier for both sides.",
        ],
      }
    ],
    steps: [
      "Enter supplier, client, GSTIN, invoice number, and date details.",
      "Add clear line items with quantity, price, discount, and HSN/SAC where required.",
      "Confirm tax treatment and rate for the supply before selecting CGST/SGST or IGST.",
      "Review taxable value, tax, rounding, total, and payment terms.",
      "Verify bank or UPI details and export the final PDF.",
      "Archive the invoice with contract, delivery, and payment records.",
    ],
    checklist: ["Unique invoice number", "Correct GSTINs and addresses", "Clear line items and HSN/SAC", "Tax treatment checked", "Bank details verified", "Final PDF archived"],
    faqs: [
      { question: "Does every freelancer need to charge GST?", answer: "No. Registration and tax obligations depend on turnover, type of supply, place of supply, and current law. Take advice for your situation rather than copying another freelancer's invoice." },
      { question: "When is IGST used instead of CGST and SGST?", answer: "Broadly, IGST is associated with inter-state supplies and CGST/SGST with intra-state supplies, but place-of-supply rules can be more detailed. Confirm before issuing." },
      { question: "Can I edit an invoice after sending it?", answer: "Avoid silently changing a sent invoice. Follow proper correction, credit-note, or revised-invoice practice and keep an audit trail." },
    ],
    related: ["upi-qr-safety", "merge-pdf-files", "compress-pdf-for-upload"],
  },
  {
    slug: "compress-video-for-whatsapp",
    title: "How to Compress a Video for WhatsApp Without Making It Unwatchable",
    description:
      "Reduce MP4, MOV, or WebM video size for WhatsApp by trimming, choosing resolution and bitrate, preserving audio, and checking the result.",
    category: "Video",
    published: "2026-12-25",
    updated: "2026-12-25",
    toolHref: "/video-compressor",
    toolLabel: "Video Compressor",
    intro: [
      "A phone video can look excellent and still be awkward to send. High resolution, high frame rate, and long duration all increase file size, while messaging apps may recompress the result again. The goal is not the smallest possible file; it is the smallest file that still shows the subject, text, and movement clearly on a phone.",
      "Trimming is often more effective than aggressive quality reduction. Remove the seconds where the camera is settling, the event has ended, or nothing important happens before you lower resolution.",
    ],
    sections: [
      {
        heading: "Trim first, compress second",
        paragraphs: [
          "Watch the clip and mark the real start and end. Ten unnecessary seconds at the beginning and end can cost more size than a modest resolution change. If the video contains several separate moments, consider sending two shorter clips rather than one long file.",
          "Keep a copy of the original. A compressed messaging version is a delivery copy, not a replacement for the family or business archive.",
        ],
      },
      {
        heading: "Choose resolution for the viewing screen",
        paragraphs: [
          "For a casual WhatsApp share, 480p is often enough when the subject is large and movement is simple. Use 720p when faces, product details, classroom writing, or small text matter. Sending 1080p through a messaging app does not guarantee the recipient sees full 1080p quality after platform processing.",
          "Frame rate matters too. A talking-head clip rarely needs the same frame rate as sport or dance. Lowering frame rate can save space, but fast movement may look less smooth.",
        ],
      },
      {
        heading: "Audio, format, and browser limits",
        paragraphs: [
          "Keep audio when speech, music, or ambient sound is part of the message. Mute only when the clip is genuinely silent or the sound is distracting. Speech clarity usually matters more than stereo detail.",
          "MP4 is the safest sharing format. Browser support for decoding MOV and recording MP4 or WebM varies, so if a file will not open, try a current Chrome, Edge, or Safari browser and keep the original unchanged.",
        ],
      },
      {
        heading: "Check the compressed copy like a recipient",
        paragraphs: [
          "Play the result on your phone without Wi-Fi assumptions: check faces, captions, product labels, and audio sync. If text is unreadable, raise resolution or bitrate rather than sending and hoping the recipient can zoom.",
          "Browser compression happens on your device and may take roughly the duration of the clip. Keep the tab open, plug in the phone for long videos, and avoid switching to memory-heavy apps.",
        ],
      },
      {
        heading: "Captions and important text",
        paragraphs: [
          "If the video contains captions, a whiteboard, a product label, or a document, test those frames specifically after compression. Faces can look acceptable while small text becomes unreadable. In that case, raise resolution, shorten the clip, or send the key frame as a separate image alongside the video. Do not assume the recipient will watch on a large screen.",
        ],
      }
    ],
    steps: [
      "Keep the original and trim unnecessary start/end seconds.",
      "Choose 480p for casual clips or 720p when detail matters.",
      "Keep audio unless the clip is meant to be silent.",
      "Compress in the browser and keep the tab open.",
      "Preview the result on a phone and check text, faces, and sound.",
      "Send the compressed copy; archive the original separately.",
    ],
    checklist: ["Original preserved", "Trim applied before compression", "Resolution matches content", "Audio checked", "Phone preview readable"],
    faqs: [
      { question: "Why is compression not instant?", answer: "Browser encoding uses your device and often processes in roughly real time. Longer and higher-resolution clips take longer." },
      { question: "Should I always choose the smallest preset?", answer: "No. Choose the smallest preset that keeps the subject and any text clear. A tiny but unreadable video has failed its purpose." },
      { question: "Why will my MOV file not open?", answer: "Browser decoding support varies by codec and platform. Try another modern browser or convert the file to MP4 first." },
    ],
    related: ["compress-pdf-for-upload", "pdf-to-jpg", "upi-qr-safety"],
  },
  {
    slug: "merge-pdf-files",
    title: "How to Merge PDF Files in the Right Order for Forms and Email",
    description:
      "Combine PDFs for applications, invoices, and study notes while checking page order, signatures, file size, and the final document.",
    category: "PDF",
    published: "2026-12-25",
    updated: "2026-12-25",
    toolHref: "/merge-pdf",
    toolLabel: "Merge PDF online free — without uploading",
    intro: [
      "Merging PDFs is simple until the combined document is opened by an admissions office, employer, or client. Then page order, missing certificates, duplicated scans, and an oversized final file become obvious. A short review before and after merging prevents most of those problems.",
      "Think of the merged PDF as a small publication. It should begin with the main form or cover page, follow a logical sequence, and contain only the documents the recipient asked for.",
    ],
    sections: [
      {
        heading: "Prepare filenames that reveal the order",
        paragraphs: [
          "Rename copies with prefixes such as 01-application, 02-photo-id, 03-certificate, and 04-declaration. Clear names make the merge queue easier to audit and reduce the chance of including an old version with a similar filename.",
          "Remove password protection only from documents you are authorised to use, and keep originals unchanged. If a document is digitally signed, check whether merging affects signature validity before relying on the combined copy.",
        ],
      },
      {
        heading: "Check thumbnails and page counts",
        paragraphs: [
          "A thumbnail can reveal that a scan is upside down, a certificate is cropped, or the same page was added twice. Page counts help confirm that a multi-page marksheet or agreement is complete.",
          "Rotate or replace problem pages before merging where possible. Fixing one source file is cleaner than editing a large combined document later.",
        ],
      },
      {
        heading: "Merge, then read the result",
        paragraphs: [
          "After downloading, page through the combined PDF from beginning to end. Confirm the first page, transitions between documents, final page, and any signature or stamp. Search for a known word if the source PDFs contain selectable text.",
          "If the recipient has a size limit, compress only after the order is correct. That way you judge the final file once and avoid recompressing several versions.",
        ],
      },
      {
        heading: "Privacy and unnecessary pages",
        paragraphs: [
          "Do not include bank statements, identity pages, or internal notes simply because they were in the same folder. Merge only what the recipient needs. If part of a page must be hidden, redact it properly and verify the exported file; covering text with a movable annotation may not be enough.",
          "Use a descriptive final filename that includes your name or reference number if the recipient requests it.",
        ],
      },
      {
        heading: "Bookmarks, forms, and signatures",
        paragraphs: [
          "Merging is a packaging step, not a guarantee that every interactive feature survives. Digital signatures, form fields, internal links, and bookmarks deserve a specific check in the combined file. If a signed original must remain verifiable, submit it separately where the recipient allows, or ask how they want signed documents handled before merging them into a larger bundle.",
        ],
      },
      {
        heading: "One last check",
        paragraphs: ["If the recipient asks for a specific document order, follow that order even when another sequence feels more logical. Application checklists often mirror the order in which reviewers verify eligibility. A contents page is rarely necessary for a short bundle, but clear filenames and a logical sequence make the combined PDF easier to trust and quicker to review."],
      }
    ],
    steps: [
      "Rename copies in the intended reading order.",
      "Remove duplicates and check each source file opens correctly.",
      "Add PDFs to the merge queue and inspect thumbnails/page counts.",
      "Reorder files, merge, and download the combined PDF.",
      "Page through the result and check signatures, stamps, and final page.",
      "Compress afterwards only if a size limit requires it.",
    ],
    checklist: ["Correct versions selected", "Logical page order", "No duplicate or blank scans", "Signatures checked", "Only necessary documents included", "Final filename clear"],
    faqs: [
      { question: "Will bookmarks and links survive merging?", answer: "They may not. Check the combined file if navigation, form fields, or signatures matter." },
      { question: "Should I compress before or after merging?", answer: "Usually after, so you can meet the final size limit in one step and check readability once." },
      { question: "Can I merge scanned and text PDFs together?", answer: "Yes. The result will contain both types of pages, although scanned pages remain images unless OCR is applied elsewhere." },
    ],
    related: ["compress-pdf-for-upload", "pdf-to-jpg", "gst-invoice-basics"],
  },
  {
    slug: "compress-pdf-for-upload",
    title: "Compress PDF to 100KB/200KB for Upload Without Ruining Readability",
    description:
      "Meet PDF KB and MB upload limits by choosing compression settings, checking scans and signatures, and preserving the original document.",
    category: "PDF",
    published: "2026-12-25",
    updated: "2026-12-25",
    toolHref: "/compress-pdf",
    toolLabel: "Compress PDF to 100KB/200KB",
    intro: [
      "Upload limits create a false sense of urgency: the form is ready, the deadline is close, and the PDF is rejected for being too large. The temptation is to choose maximum compression immediately. That can turn small print, stamps, and signatures into grey blocks.",
      "A better method is to work backwards from the limit, use the lightest setting that fits, and inspect the result as the reviewer will see it.",
    ],
    sections: [
      {
        heading: "Know the exact limit and other rules",
        paragraphs: [
          "Note maximum file size, permitted format, page limit, and filename rules. Some portals reject a PDF for page count or password protection even when the size is correct. Converting a document to the wrong format to save space can create a new rejection.",
          "Keep the original untouched. Compression is a delivery copy; the original remains your evidence if the portal or recipient asks for a clearer version.",
        ],
      },
      {
        heading: "Understand why scans shrink more than text PDFs",
        paragraphs: [
          "A text PDF stores characters and drawing instructions efficiently, so it may already be compact. A scanned PDF is mostly page images, which can be resized and recompressed substantially. Photo-heavy brochures behave more like scans.",
          "If a text PDF barely shrinks, remove unnecessary pages or embedded images rather than forcing extreme settings that damage readability.",
        ],
      },
      {
        heading: "Use settings progressively",
        paragraphs: [
          "Start with a balanced or recommended preset. Compare the resulting size with the limit. Only move to stronger compression or grayscale if the file remains too large or colour is genuinely unnecessary.",
          "Grayscale is effective for black-and-white forms and notes. Avoid it for colour certificates, charts, highlighted sections, or stamps where colour helps authenticity and interpretation.",
        ],
      },
      {
        heading: "Inspect the pages that matter",
        paragraphs: [
          "Open the compressed PDF at 100% zoom. Check names, dates, registration numbers, signatures, seals, QR codes, and footnotes. Scroll to the last page as well as the first; compression problems are not always visible on the cover.",
          "Remember that re-rendered compression may remove selectable text, links, and form fields. If those features matter, keep and submit the original where the portal allows it.",
        ],
      },
      {
        heading: "Split only when the portal allows it",
        paragraphs: [
          "If a document remains too large after sensible compression, splitting can help only when the portal accepts multiple files or separate sections. Do not split a single required document into pieces if the instructions ask for one PDF. Instead, remove unnecessary pages, rescan at a lower but readable resolution, or contact the receiving organisation for an alternative submission route.",
        ],
      },
      {
        heading: "One last check",
        paragraphs: ["When a deadline is close, upload the checked compressed copy first and keep the original ready if the organisation requests a clearer version. Do not spend the final minutes experimenting with extreme settings. A readable file inside the limit, submitted with an acknowledgement saved, is better than a theoretically smaller file that nobody can verify."],
      }
    ],
    steps: [
      "Record the portal size, format, and page rules.",
      "Keep the original and compress a copy with a balanced preset.",
      "Compare the new size with the limit.",
      "Increase compression or use grayscale only if necessary.",
      "Inspect small text, stamps, signatures, and QR codes at 100% zoom.",
      "Upload the checked copy and save the submission acknowledgement.",
    ],
    checklist: ["Exact limit known", "Original preserved", "Lightest sufficient setting used", "Small print readable", "Selectable-text loss understood", "Acknowledgement saved"],
    faqs: [
      { question: "Why is my compressed PDF still too large?", answer: "It may contain many high-resolution scanned pages. Remove unnecessary pages, use stronger settings carefully, or split the document if the portal permits multiple uploads." },
      { question: "Will compression remove selectable text?", answer: "It can when pages are re-rendered as images. Keep the original if searchability, links, or form fields matter." },
      { question: "Is grayscale safe for certificates?", answer: "Only when colour is not important and the receiving authority accepts it. Check seals, photographs, and coloured text carefully." },
    ],
    related: ["merge-pdf-files", "pdf-to-jpg", "ssc-photo-signature-size"],
  },
  {
    slug: "pdf-to-jpg",
    title: "PDF to JPG: Choose Pages, Format, and Resolution for Clear Images",
    description:
      "Convert PDF pages to JPG or PNG for slides, chats, listings, and portals while balancing sharpness, file size, and privacy.",
    category: "PDF",
    published: "2026-12-25",
    updated: "2026-12-25",
    toolHref: "/pdf-to-jpg",
    toolLabel: "PDF to JPG Converter",
    intro: [
      "Converting a PDF page to an image is useful when a slide, chat, marketplace listing, or upload form expects a picture. It is less useful when the recipient needs selectable text, links, or a document that can be searched. Choosing the right pages and resolution makes the difference between a crisp image and a blurry screenshot.",
      "Start by asking where the image will be viewed. A phone chat, a presentation screen, and a printed poster need very different amounts of detail.",
    ],
    sections: [
      {
        heading: "Convert only the pages you need",
        paragraphs: [
          "A full report converted page by page creates a large ZIP and more opportunities to share the wrong page. Select the cover, chart, certificate, or table that the recipient actually needs. Check page numbers against the PDF viewer, especially when the document has an unnumbered cover.",
          "If several pages belong together, name the downloaded images in order before sending them.",
        ],
      },
      {
        heading: "JPG for photos, PNG for sharp text",
        paragraphs: [
          "JPG compresses photographs and scans efficiently, but it can create artefacts around letters and line art. PNG is usually larger and better for diagrams, screenshots, logos, and text-heavy pages. For a certificate with a photograph and seal, compare both if file size allows.",
          "Do not convert a JPG back and forth repeatedly. Each lossy save can reduce quality further.",
        ],
      },
      {
        heading: "Resolution and render scale",
        paragraphs: [
          "A 1x render is compact for quick sharing. A 2x render is a good default for slides and documents. Use 3x for print or detailed diagrams, accepting larger files and slower processing on phones.",
          "Zoom into the downloaded image rather than judging the thumbnail. Check table numbers, footnotes, signatures, and QR codes.",
        ],
      },
      {
        heading: "Privacy and document integrity",
        paragraphs: [
          "An image of a page can be forwarded easily and may expose information outside the selected area if the whole page is converted. Crop or redact before sharing where appropriate, and verify the final image.",
          "Keep the original PDF as the authoritative version. The image is a presentation copy, not a replacement for a signed or searchable document.",
        ],
      },
      {
        heading: "Naming converted pages",
        paragraphs: [
          "Rename exported images with the document name and page number, especially when several pages will be uploaded separately. A sequence such as certificate-page-01.jpg is easier to audit than a folder of identical download names. Before sending, open the first and last images to confirm the range did not include a blank cover or omit the final signed page.",
        ],
      },
      {
        heading: "One last check",
        paragraphs: ["For social sharing, remember that platforms recompress images again. Start with a sharper export than the final display size seems to require, then check the uploaded preview. If small text becomes unreadable after platform processing, share a cropped detail image or the original PDF instead of forcing the whole page into one picture."],
      }
    ],
    steps: [
      "Decide where the image will be viewed or uploaded.",
      "Select only the required PDF pages.",
      "Choose JPG for photos/scans or PNG for text/diagrams.",
      "Use 2x scale for most slides and documents.",
      "Download individual images or a ZIP.",
      "Zoom in to check text, seals, and cropping before sharing.",
    ],
    checklist: ["Correct pages selected", "Format matches content", "Resolution sufficient but not excessive", "Sensitive details checked", "Original PDF retained"],
    faqs: [
      { question: "Why is my converted text blurry?", answer: "The render scale may be too low or JPG compression too strong. Try 2x scale or PNG for text-heavy pages." },
      { question: "Can I convert a password-protected PDF?", answer: "You may need to unlock it first with the correct password and permission to use the document." },
      { question: "Will links work in the JPG?", answer: "No. A JPG is a picture of the page. Share the PDF when links, search, or form fields matter." },
    ],
    related: ["merge-pdf-files", "compress-pdf-for-upload", "compress-video-for-whatsapp"],
  },
  {
    slug: "upi-qr-safety",
    title: "UPI QR Codes: Create, Test, and Share Them Safely",
    description:
      "Create a static UPI QR code, verify the payee name and amount, avoid common scams, and print or share it without losing scannability.",
    category: "Business",
    published: "2026-12-25",
    updated: "2026-12-25",
    toolHref: "/upi-qr-code-generator",
    toolLabel: "UPI QR Code Generator for Shops",
    intro: [
      "A UPI QR code is convenient because the payer does not need to type a virtual payment address. That convenience also means a wrong or replaced code can send money to the wrong person. Creating the code is only half the job; testing and protecting it are equally important.",
      "Static QR codes encode the payment details directly and do not expire through a redirect service. If your UPI ID or business name changes, create and replace the code everywhere it is displayed.",
    ],
    sections: [
      {
        heading: "Enter details exactly",
        paragraphs: [
          "Copy the UPI ID from your payment or banking app rather than typing it from memory. Add the payee name exactly as customers should see it. Decide whether the amount should be fixed or left for the payer to enter; a fixed amount is useful for a product or fee, while an open amount suits a shop counter.",
          "A note can help reconciliation, but avoid putting sensitive customer information into a code that will be printed or shared publicly.",
        ],
      },
      {
        heading: "Design for scanning, not decoration",
        paragraphs: [
          "Keep strong contrast between the QR pattern and background. A centre logo can work, but it covers part of the code and should be tested at the final print size. Leave a clear quiet zone around the code and avoid placing it over a busy photograph.",
          "Download SVG for print when possible, or a high-resolution PNG for digital sharing. Do not stretch the code into a rectangle.",
        ],
      },
      {
        heading: "Test with more than one app",
        paragraphs: [
          "Scan the final printed or exported code with at least two UPI apps if available. Confirm payee name, UPI ID, amount behaviour, and note before displaying it. A preview inside the generator is not a substitute for testing the exported file.",
          "For a shop or stall, check the code after printing and lamination. Glare, fading, and a sticker placed over part of the code can prevent scanning or redirect payment.",
        ],
      },
      {
        heading: "Protect customers and yourself",
        paragraphs: [
          "Display the payee name beside the code so customers can compare it with the name shown by their app. Inspect physical codes regularly for replacement stickers. Staff should confirm payment in the business account or soundbox, not only from a customer's screenshot.",
          "Never enter a UPI PIN to receive money. A request that asks the receiver to enter a PIN or approve a collect request unexpectedly should be treated with caution and verified through official bank channels.",
        ],
      },
      {
        heading: "Reconcile payments daily",
        paragraphs: [
          "A QR code brings payments in, but reconciliation keeps the business in control. Match the day's UPI receipts with invoices or sales records, investigate unmatched amounts promptly, and keep staff from relying only on customer screenshots. If a code is replaced or a UPI ID changes, update printed displays, PDFs, menus, and social profiles at the same time.",
        ],
      }
    ],
    steps: [
      "Copy the UPI ID from your banking or payment app.",
      "Add payee name and decide whether to fix the amount.",
      "Keep high contrast and test any centre logo carefully.",
      "Export SVG for print or high-resolution PNG for digital use.",
      "Scan the final file or print with UPI apps and verify payee details.",
      "Inspect displayed codes regularly for tampering.",
    ],
    checklist: ["UPI ID copied accurately", "Payee name verified in app", "Amount behaviour intentional", "Print scan tested", "Physical code checked for stickers", "Staff verify receipt independently"],
    faqs: [
      { question: "Does a static UPI QR expire?", answer: "The code itself does not expire through a redirect, but it stops being useful if the UPI ID, account, or business details change." },
      { question: "Should I include a fixed amount?", answer: "Use a fixed amount for a defined product or fee. Leave it open for variable shop payments, and make the expected amount clear to the payer." },
      { question: "Can a logo break the QR code?", answer: "Yes if it covers too much or contrast is poor. Test the exported code at final size with real payment apps." },
    ],
    related: ["gst-invoice-basics", "compress-video-for-whatsapp", "merge-pdf-files"],
  },
  {
    slug: "exam-photo-mistakes",
    title: "7 Exam Photo Mistakes That Cause Upload Problems",
    description:
      "Avoid common exam application photo errors: wrong cycle rules, stretched crops, faint signatures, excessive compression, and unchecked previews.",
    category: "Exam forms",
    published: "2026-12-25",
    updated: "2026-12-25",
    toolHref: "/exam-photo-signature-resizer",
    toolLabel: "Exam Photo & Signature Resizer",
    intro: [
      "Most exam photo problems are not caused by a lack of software. They come from using last year's rules, stretching an image to fit a box, or compressing until the face and signature are barely visible. The good news is that these mistakes are easy to prevent with a slower final check.",
      "This guide collects the failures candidates repeat across SSC, UPSC, banking, railway, and state examinations. The official notification for your exact recruitment remains the authority.",
    ],
    sections: [
      {
        heading: "Mistake 1: copying rules from another exam",
        paragraphs: [
          "A photo prepared for one portal may have the wrong dimensions, KB range, background, or name/date strip for another. Even within the same organisation, requirements can change by cycle. Read the current notification and label the final file with the exam name.",
          "Be especially careful with minimum file sizes. Getting below a maximum is only one side of the requirement.",
        ],
      },
      {
        heading: "Mistakes 2 and 3: stretching and over-cropping",
        paragraphs: [
          "Forcing a portrait into a different proportion makes the face look wider or taller. Crop to the required shape first, then resize. At the same time, do not crop so tightly that hair, chin, or signature strokes touch the edge.",
          "Keep a small margin and compare the preview with the original. If the person in the preview looks distorted, recreate the file rather than submitting and hoping nobody notices.",
        ],
      },
      {
        heading: "Mistakes 4 and 5: faint signatures and excessive compression",
        paragraphs: [
          "Thin pen strokes disappear quickly at small file sizes. Rewrite the signature larger with a dark pen, scan it straight-on, and crop away empty paper. For the photograph, aim inside the permitted KB range instead of chasing the smallest possible file.",
          "Repeatedly compressing an already compressed copy removes detail each time. Always return to the clearest original when making another version.",
        ],
      },
      {
        heading: "Mistakes 6 and 7: wrong details and no preview check",
        paragraphs: [
          "Name and date strips create their own risks: misspelled names, wrong date format, or adding the strip when it was not requested. Verify every character against the application.",
          "Finally, inspect the portal preview and save the acknowledgement. Confirm photo and signature are not swapped, the face is recognisable, and no document is cropped. That last minute of attention is cheaper than a correction window that may never open.",
        ],
      },
      {
        heading: "Build a reusable preparation routine",
        paragraphs: [
          "Keep one folder containing a recent original photograph, a clean signature scan, and notes of the rules used for each application. For every new exam, copy the originals, check the current notification, create exam-specific resized versions, and save the acknowledgement. A routine prevents the most common error: assuming a file that worked once will satisfy every portal.",
        ],
      },
      {
        heading: "One last check",
        paragraphs: ["Treat the final preview as part of the examination process, not as a decorative confirmation screen. Zoom in where the portal allows, compare the photograph with your identity document, and confirm that the signature belongs to you and is not swapped with another upload. Two careful minutes here can prevent weeks of uncertainty later."],
      }
    ],
    steps: [
      "Read the current official notification, not an old screenshot.",
      "Crop to the required proportion before resizing.",
      "Rewrite faint signatures with a dark pen.",
      "Compress once from the original and stay inside the KB range.",
      "Verify name/date spelling and format if a strip is required.",
      "Inspect the portal preview and save the acknowledgement.",
    ],
    checklist: ["Current rules used", "No stretching", "Signature legible", "Not over-compressed", "Name/date correct", "Preview checked"],
    faqs: [
      { question: "Can I fix a photo after final submission?", answer: "Only if the authority provides a correction window. Do not rely on one; check the preview before submitting." },
      { question: "Is a studio photo always better than a phone photo?", answer: "Not necessarily. A clear, evenly lit phone photo with the correct background and crop can work, but a studio may help with lighting and proportions." },
      { question: "What is the safest KB target?", answer: "A value comfortably inside the official range that preserves clarity. Avoid both the maximum edge and unnecessary extreme compression." },
    ],
    related: ["ssc-photo-signature-size", "upsc-photo-size", "resize-signature-under-kb"],
  },
  {
    slug: "neet-jee-photo-signature-size",
    title: "NEET & JEE Photo and Signature Size (NTA): KB Limits Explained",
    description:
      "NTA applications commonly ask for a photo of 10KB–200KB and signature of 10KB–100KB with most of the face visible. Verify the current bulletin, then resize cleanly.",
    category: "Exam forms",
    published: "2026-12-27",
    updated: "2026-12-27",
    toolHref: "/exam-photo-signature-resizer",
    toolLabel: "NEET/JEE Photo & Signature Resizer",
    intro: [
      "NEET and JEE (Main) applications run through the National Testing Agency, and their photo and signature uploads follow NTA's pattern rather than SSC's: you upload both files, and the size ranges are wider than banking exams. Recent NTA bulletins have commonly asked for a photograph between 10KB and 200KB and a signature between 10KB and 100KB, with the face covering most of the frame (often stated as about 80 percent).",
      "Treat those numbers as a starting point, not a promise. The information bulletin for your exam and session is the authority — read its photograph and signature specifications before resizing, because NTA can and does adjust requirements between cycles.",
    ],
    sections: [
      {
        heading: "What NTA usually asks for",
        paragraphs: [
          "In recent cycles the pattern has been: a recent colour photograph on a plain light background, face clearly visible and occupying most of the frame, JPG format, roughly 10KB to 200KB; and a signature in dark ink on plain white paper, JPG, roughly 10KB to 100KB. NEET has additionally asked candidates to keep extra copies of the same photograph (including a postcard-size print) for later stages in some cycles.",
          "Write down the exact values from your bulletin: format, minimum and maximum KB, dimensions if stated, background, whether name and date must appear on the photo, and how many prints to keep. Then resize to those values — the resizer's NEET/JEE presets start from the common 200KB photo and 100KB signature caps.",
        ],
        bullets: ["Photo: commonly JPG, 10KB–200KB, face about 80% of frame", "Signature: commonly JPG, 10KB–100KB, dark ink on white paper", "Plain light background, no cap or sunglasses", "Check name/date and print-copy instructions in your bulletin"],
      },
      {
        heading: "Photograph: recognisable beats retouched",
        paragraphs: [
          "Use a recent, straight-on photograph with even light and no heavy filter. Crop so your face fills most of the frame without cutting the forehead or chin; a distant full-body crop wastes the file's detail and can fail the face-coverage expectation.",
          "Keep the same photograph for the application, admit card, and any prints the bulletin asks you to carry. Changing hairstyle or appearance drastically between application and exam day creates avoidable questions at the centre.",
        ],
      },
      {
        heading: "Signature: sign it the way you will sign at the centre",
        paragraphs: [
          "Sign in dark ink on plain white paper, in the style you normally use, then scan or photograph it straight-on and crop closely. Resize into the bulletin's KB range and check every stroke at full size. Do not use all-capital block letters if your usual signature is cursive, and keep the signature consistent across the application and exam-day documents.",
        ],
      },
      {
        heading: "Final checks before submitting",
        paragraphs: [
          "Open the resized photo and signature at full size, confirm file sizes sit inside the stated ranges (above the minimum as well as below the maximum), and inspect the application preview for stretching or swapped files. Save the exact uploaded files with your application acknowledgement; correction windows, when offered, are limited and should not be your plan A.",
        ],
      },
    ],
    steps: [
      "Read the photograph and signature specifications in the current NTA bulletin.",
      "Choose a recent photo with your face filling most of the frame on a plain background.",
      "Sign in dark ink on white paper and scan it straight-on.",
      "Resize photo and signature to the bulletin's KB ranges using the NEET/JEE presets as a starting point.",
      "Check both files at full size and in the application preview before submitting.",
      "Keep prints and the exact uploaded files for admit card and exam day.",
    ],
    checklist: ["Current NTA bulletin checked", "Photo KB inside stated range", "Face fills most of the frame", "Signature strokes clear and consistent", "Preview inspected, files archived"],
    faqs: [
      { question: "What is the NEET/JEE photo size in KB?", answer: "Recent NTA bulletins have commonly specified JPG photographs between 10KB and 200KB and signatures between 10KB and 100KB. Confirm the exact range in the bulletin for your exam and session before resizing." },
      { question: "Does my NEET photo need name and date printed on it?", answer: "Only if your session's bulletin says so. Requirements on name/date strips have varied, so follow the current instructions rather than an old studio template." },
      { question: "Can I use my SSC or IBPS resized photo for NEET/JEE?", answer: "Not safely. NTA size ranges and framing expectations differ from SSC (live capture) and IBPS (200x230, 20KB-50KB). Prepare and verify a separate copy for NTA." },
    ],
    related: ["ssc-photo-signature-size", "ibps-bank-exam-photo", "exam-photo-mistakes"],
  },
  {
    slug: "rotate-pdf-pages",
    title: "Rotate PDF Pages: Fix Sideways Scans Before Uploading",
    description: "Sideways or upside-down PDF pages fail form checks and print wrong. Rotate all pages or only selected pages, then verify before submitting.",
    category: "PDF tasks", published: "2026-12-28", updated: "2026-12-28",
    toolHref: "/rotate-pdf", toolLabel: "Rotate PDF Pages Online Free",
    intro: [
      "Phone scans and photographed documents often save landscape pages into a portrait PDF. The file looks fine in a reader that auto-rotates, then a form portal, printer, or checker displays it sideways. Fixing orientation in the file itself — rather than tilting your head in every viewer — takes under a minute.",
      "This guide covers which angle to choose, how to rotate only the affected pages, and the checks to run before the corrected file goes to a portal or printer.",
    ],
    sections: [
      { heading: "Which angle do you need?", paragraphs: ["Look at where the top of the page points. If the top points to the right, the page must turn 90 degrees counter-clockwise. If the top points to the left, turn it 90 degrees clockwise. A page that is simply upside down needs 180 degrees. When a mixed bundle has pages facing different ways, rotate in two passes with different page ranges rather than turning everything at once."], bullets: ["Top points right: 90° counter-clockwise", "Top points left: 90° clockwise", "Upside down: 180°", "Mixed directions: separate passes by page range"] },
      { heading: "Rotate only the pages that need it", paragraphs: ["Certificate bundles commonly mix portrait forms with landscape marksheets and ID copies. Enter a range such as 1-3, 5 so correctly oriented pages stay untouched. Page numbers refer to position in the file, counting from 1 — check them in a reader first, especially after merging several documents."] },
      { heading: "Rotation is not straightening", paragraphs: ["Rotating changes the orientation stored for the page; it does not deskew a crooked scan, crop white borders, or sharpen faint text. A page photographed at a slight angle stays slightly angled. For that, re-scan straight-on, or crop the margins so the content at least fills the page. Text and image quality are unchanged by rotation because nothing is re-rendered."] },
      { heading: "Order of operations for a submission bundle", paragraphs: ["Merge the documents first, delete blank or duplicate pages, rotate anything sideways, crop heavy scan borders, then compress to the portal size limit and add page numbers last. Doing size and numbering last means both reflect the final document the checker will see."] },
    ],
    steps: ["Open the PDF and note which pages are sideways and which way their tops point.", "Add the PDF to the rotate tool and choose the angle.", "Enter a page range if only some pages need turning; leave blank for all.", "Download the corrected copy and page through it fully.", "Compress or number the final version only after orientation is right."],
    checklist: ["Every page upright in a plain reader", "No page rotated twice by mistake", "Original kept until submission is accepted"],
    faqs: [
      { question: "Will rotating a PDF change its text or quality?", answer: "No. Rotation changes the orientation stored for each page. Selectable text stays selectable and images keep their resolution." },
      { question: "My reader shows the page upright but the portal shows it sideways. Why?", answer: "Some readers auto-rotate for display without changing the file. Portals and printers usually honour the stored orientation, so fix it in the file with the rotate tool." },
      { question: "Can I rotate a password-protected PDF?", answer: "Unlock it first with the password you are authorised to use, then rotate the unlocked copy." },
    ],
    related: ["merge-pdf-files", "compress-pdf-for-upload", "pdf-to-jpg"],
  },
  {
    slug: "add-page-numbers-to-pdf",
    title: "Add Page Numbers to a PDF: Assignments and Bundles",
    description: "Number a report, assignment, or application bundle with position, format, start number, and skip-cover options — then check the sequence.",
    category: "PDF tasks", published: "2026-12-28", updated: "2026-12-28",
    toolHref: "/add-page-numbers-to-pdf", toolLabel: "Add Page Numbers to PDF",
    intro: [
      "Page numbers turn a stack of pages into a document someone can reference: an examiner citing page 14, a checker asking for the annexure on page 9, a reviewer commenting on a draft. Adding them is the last step of preparing a file, after merging, deleting, and rotating — because any later change shifts the sequence.",
      "This guide covers position and format choices, cover pages, continuing numbering across files, and the final sequence check.",
    ],
    sections: [
      { heading: "Choose position and format", paragraphs: ["Bottom centre is the safest default for assignments and reports. Bottom right suits documents that will be bound or flipped quickly. Top positions work when footers already carry other information. For format, a plain number is cleanest; 'Page N' reads formally; 'N / total' helps a checker confirm no page is missing from a bundle. Numbers sit in the margin in small grey type, so check pages with very tight margins or full-bleed scans before printing."], bullets: ["Bottom centre: assignments and reports", "N / total: bundles where completeness matters", "Avoid positions that collide with stamps or signatures"] },
      { heading: "Cover pages and start numbers", paragraphs: ["Tick skip-first-page when page one is a title or cover sheet, so numbering begins on the first content page. Use a custom start number when this file continues an earlier document — a second annexure volume, for example — so references stay consistent across the set. Decide whether the cover counts in the total before choosing the N / total format, and keep the convention consistent across every file in the submission."] },
      { heading: "Number last, after every other edit", paragraphs: ["Merging adds pages, deleting removes them, and splitting changes what 'page 9' means. Finish all structural edits first: merge in order, delete blanks and duplicates, rotate sideways pages, sign where needed, and only then add numbers. If a page changes afterwards, re-number from the unnumbered original rather than stamping a second set of numbers over the first."] },
      { heading: "Check the sequence before submitting", paragraphs: ["Open the numbered file and verify the first numbered page, one page after any annexure break, and the last page. Confirm the total matches the page count the portal reports, and that no number sits on top of a signature, stamp, or QR code. Keep the unnumbered original until the submission is accepted."] },
    ],
    steps: ["Finish merging, deleting, rotating, and signing first.", "Add the final PDF to the page-numbers tool.", "Pick position and format; set skip-cover and start number if needed.", "Download and check first, middle, and last numbered pages.", "Compress to the upload limit only after numbering is final."],
    checklist: ["Sequence has no gaps or duplicates", "Cover page handled as intended", "Numbers clear of stamps and signatures", "Unnumbered original kept"],
    faqs: [
      { question: "Can numbering start from a number other than 1?", answer: "Yes. Set the start number when the file continues an earlier document or annexure volume." },
      { question: "Should the cover page be numbered?", answer: "Usually not. Skip the first page so numbering starts on the first content page, unless your institution's format says otherwise." },
      { question: "Can I remove page numbers later?", answer: "Numbers are drawn onto the pages, so keep the unnumbered original. Re-number from that copy if the document changes." },
    ],
    related: ["merge-pdf-files", "compress-pdf-for-upload", "pdf-to-jpg"],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function guideWordCount(guide: Guide): number {
  const text = [
    ...guide.intro,
    ...guide.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...guide.steps,
    ...guide.checklist,
    ...guide.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}
