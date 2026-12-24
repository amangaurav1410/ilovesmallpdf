"use client";

export type PdfJsModule = typeof import("pdfjs-dist");

let pdfjsPromise: Promise<PdfJsModule> | null = null;

/**
 * Dynamically imports pdfjs-dist only in the browser and points the worker
 * to /public/pdf.worker.min.mjs to avoid Next.js SSR / bundler worker errors.
 */
export async function loadPdfJs(): Promise<PdfJsModule> {
  if (typeof window === "undefined") {
    throw new Error("pdfjs-dist can only be loaded in the browser.");
  }
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist").then((mod) => {
      if (mod.GlobalWorkerOptions.workerSrc !== "/pdf.worker.min.mjs") {
        mod.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      }
      return mod;
    });
  }
  return pdfjsPromise;
}

export async function renderPdfPageToCanvas(
  pdfDoc: import("pdfjs-dist").PDFDocumentProxy,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  scale = 1.5
): Promise<{ width: number; height: number }> {
  const page = await pdfDoc.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);

  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  const renderTask = page.render({
    canvas,
    viewport,
  });
  await renderTask.promise;

  return { width: viewport.width, height: viewport.height };
}

export function copyUint8Array(bytes: Uint8Array): Uint8Array {
  return new Uint8Array(bytes);
}

/**
 * Default pdfjs-dist document options using bundled /public/standard_fonts/
 * so standard PDF fonts render cleanly without missing-font warnings.
 */
export function buildPdfDocumentParams(bytes: Uint8Array) {
  return {
    data: copyUint8Array(bytes),
    standardFontDataUrl: "/standard_fonts/",
  };
}

/**
 * Converts a File (PNG, JPG, WebP, etc.) into a Blob of the target MIME type via Canvas.
 * Useful because pdf-lib natively embeds JPEG and PNG bytes, not WebP.
 */
export async function fileToImageBytes(
  file: File
): Promise<{ bytes: Uint8Array; format: "jpg" | "png"; width: number; height: number }> {
  const arrayBuffer = await file.arrayBuffer();
  const isJpeg = file.type === "image/jpeg" || /\.jpe?g$/i.test(file.name);
  const isPng = file.type === "image/png" || /\.png$/i.test(file.name);

  const dimensions = await getImageDimensionsFromFile(file);

  if (isJpeg) {
    return {
      bytes: new Uint8Array(arrayBuffer),
      format: "jpg",
      width: dimensions.width,
      height: dimensions.height,
    };
  }
  if (isPng) {
    return {
      bytes: new Uint8Array(arrayBuffer),
      format: "png",
      width: dimensions.width,
      height: dimensions.height,
    };
  }

  // Convert WebP or other browser-supported image formats to PNG bytes
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadHtmlImage(objectUrl);
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not initialize canvas context.");
    ctx.drawImage(img, 0, 0);
    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("Image conversion failed."))),
        "image/png"
      );
    });
    return {
      bytes: new Uint8Array(await pngBlob.arrayBuffer()),
      format: "png",
      width: img.naturalWidth,
      height: img.naturalHeight,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image."));
    img.src = src;
  });
}

export async function getImageDimensionsFromFile(
  file: File
): Promise<{ width: number; height: number }> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadHtmlImage(url);
    return { width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(",")[1] || "";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

