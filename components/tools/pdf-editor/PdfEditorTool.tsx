"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import {
  MousePointer2,
  FilePenLine,
  Type,
  PenTool,
  Square,
  Highlighter,
  ImagePlus,
  Undo2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  FilePlus2,
  Loader2,
  AlertCircle,
  X,
  RotateCw,
  Bold,
  Italic,
  Search,
  Sparkles,
  Eye,
  EyeOff,
  PanelLeft,
  Check,
} from "lucide-react";
import { PDFDocument, rgb, StandardFonts, LineCapStyle, degrees, type PDFFont } from "pdf-lib";
import { Dropzone } from "@/components/layout/Dropzone";
import { loadPdfJs, buildPdfDocumentParams, copyUint8Array } from "@/lib/pdf-utils";
import { downloadBlob, sanitizeFilename, uid, formatBytes } from "@/lib/format";

type EditorTool = "edit-text" | "select" | "text" | "draw" | "whiteout" | "highlight" | "image";
type FontFamilyKey = "sans" | "serif" | "mono";

interface DetectedTextBlock {
  id: string;
  page: number;
  str: string;
  x: number; // normalized 0..1 from top-left of displayed page
  y: number;
  w: number;
  h: number;
  fontSize: number; // PDF points
  fontFamily: FontFamilyKey;
  bold: boolean;
  italic: boolean;
  detectedFontLabel: string;
  baselineRatioY: number;
}

interface BaseAnnotation {
  id: string;
  page: number;
}

interface TextAnnotation extends BaseAnnotation {
  type: "text";
  x: number;
  y: number;
  text: string;
  fontSize: number; // PDF points
  fontFamily: FontFamilyKey;
  bold: boolean;
  italic: boolean;
  color: string;
  coverBox?: { x: number; y: number; w: number; h: number };
  bgColor?: string;
  baselineRatioY?: number;
  originalFontLabel?: string;
  sourceBlockId?: string;
}

interface DrawAnnotation extends BaseAnnotation {
  type: "draw";
  points: Array<{ x: number; y: number }>;
  color: string;
  strokeWidth: number;
}

interface RectAnnotation extends BaseAnnotation {
  type: "whiteout" | "highlight";
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}

interface ImageAnnotation extends BaseAnnotation {
  type: "image";
  x: number;
  y: number;
  w: number;
  h: number;
  dataUrl: string;
  mimeType: "image/png" | "image/jpeg";
}

type Annotation = TextAnnotation | DrawAnnotation | RectAnnotation | ImageAnnotation;

interface ActiveTextEditorState {
  mode: "new" | "replace" | "edit-existing-ann";
  x: number;
  y: number;
  text: string;
  fontSize: number;
  fontFamily: FontFamilyKey;
  bold: boolean;
  italic: boolean;
  color: string;
  bgColor: string;
  coverBox?: { x: number; y: number; w: number; h: number };
  baselineRatioY?: number;
  detectedFontLabel?: string;
  sourceBlockId?: string;
  editingAnnId?: string;
}

const HIGHLIGHT_COLORS = [
  { label: "Yellow", hex: "#FACC15" },
  { label: "Green", hex: "#4ADE80" },
  { label: "Blue", hex: "#60A5FA" },
  { label: "Pink", hex: "#F472B6" },
];

function hexToRgbValues(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0");
  const num = parseInt(full, 16);
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function colorDist(a: [number, number, number], b: [number, number, number]): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

function detectFontStyle(
  fontName: string,
  styleFamily: string
): { fontFamily: FontFamilyKey; bold: boolean; italic: boolean; label: string } {
  const combined = `${fontName} ${styleFamily}`.toLowerCase();
  let fontFamily: FontFamilyKey = "sans";
  if (/times|serif|georgia|garamond|cambria|palatino|minion|book|roman/.test(combined)) {
    fontFamily = "serif";
  } else if (/courier|mono|consolas|menlo|fixed|lucida console/.test(combined)) {
    fontFamily = "mono";
  }
  const bold = /bold|black|heavy|semibold|demi|-bd\b|\b700\b|\b800\b/.test(combined);
  const italic = /italic|oblique|slant|-it\b/.test(combined);

  const famLabel = fontFamily === "serif" ? "Serif" : fontFamily === "mono" ? "Mono" : "Sans";
  const weightLabel =
    bold && italic ? "Bold Italic" : bold ? "Bold" : italic ? "Italic" : "Regular";
  return { fontFamily, bold, italic, label: `${famLabel} · ${weightLabel}` };
}

function cssFontFamily(fam: FontFamilyKey): string {
  if (fam === "serif") return "'Times New Roman', Times, Georgia, serif";
  if (fam === "mono") return "'Courier New', Courier, monospace";
  return "Helvetica, Arial, sans-serif";
}

function pickStandardFont(
  fam: FontFamilyKey,
  bold: boolean,
  italic: boolean
): StandardFonts {
  if (fam === "serif") {
    if (bold && italic) return StandardFonts.TimesRomanBoldItalic;
    if (bold) return StandardFonts.TimesRomanBold;
    if (italic) return StandardFonts.TimesRomanItalic;
    return StandardFonts.TimesRoman;
  }
  if (fam === "mono") {
    if (bold && italic) return StandardFonts.CourierBoldOblique;
    if (bold) return StandardFonts.CourierBold;
    if (italic) return StandardFonts.CourierOblique;
    return StandardFonts.Courier;
  }
  if (bold && italic) return StandardFonts.HelveticaBoldOblique;
  if (bold) return StandardFonts.HelveticaBold;
  if (italic) return StandardFonts.HelveticaOblique;
  return StandardFonts.Helvetica;
}

/**
 * Replaces characters outside WinAnsi encoding so pdf-lib StandardFonts
 * never crash when exporting edited PDF text containing symbols like ₹, —, “”, •, ﬁ.
 */
function sanitizeForWinAnsi(input: string, font: PDFFont): string {
  const mapped = input
    .replace(/\u00A0/g, " ")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u2022/g, "*")
    .replace(/\uFB01/g, "fi")
    .replace(/\uFB02/g, "fl")
    .replace(/\u20B9/g, "Rs. ");

  let safe = "";
  for (const ch of mapped) {
    try {
      font.encodeText(ch);
      safe += ch;
    } catch {
      safe += "?";
    }
  }
  return safe;
}

/**
 * Single-pass fast color sampler for background fill & ink color from the PDF canvas.
 */
function sampleTextColors(
  canvas: HTMLCanvasElement,
  box: { x: number; y: number; w: number; h: number }
): { textColor: string; bgColor: string } {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || canvas.width === 0 || canvas.height === 0) {
    return { textColor: "#0F172A", bgColor: "#FFFFFF" };
  }

  const padX = Math.max(3, Math.round(canvas.width * 0.004));
  const padY = Math.max(3, Math.round(canvas.height * 0.004));

  const x0 = Math.max(0, Math.floor(box.x * canvas.width) - padX);
  const y0 = Math.max(0, Math.floor(box.y * canvas.height) - padY);
  const x1 = Math.min(canvas.width, Math.ceil((box.x + box.w) * canvas.width) + padX);
  const y1 = Math.min(canvas.height, Math.ceil((box.y + box.h) * canvas.height) + padY);
  const rw = Math.max(1, x1 - x0);
  const rh = Math.max(1, y1 - y0);

  try {
    const data = ctx.getImageData(x0, y0, rw, rh).data;
    const bgSamples: Array<[number, number, number]> = [];
    const readPx = (lx: number, ly: number): [number, number, number] => {
      const i = (Math.max(0, Math.min(rh - 1, ly)) * rw + Math.max(0, Math.min(rw - 1, lx))) * 4;
      return [data[i], data[i + 1], data[i + 2]];
    };

    // Border pixels for background color
    const stepX = Math.max(1, Math.floor(rw / 12));
    for (let lx = 0; lx < rw; lx += stepX) {
      bgSamples.push(readPx(lx, 0));
      bgSamples.push(readPx(lx, rh - 1));
    }
    bgSamples.push(readPx(0, Math.floor(rh / 2)));
    bgSamples.push(readPx(rw - 1, Math.floor(rh / 2)));

    const rs = bgSamples.map((c) => c[0]).sort((a, b) => a - b);
    const gs = bgSamples.map((c) => c[1]).sort((a, b) => a - b);
    const bs = bgSamples.map((c) => c[2]).sort((a, b) => a - b);
    const mid = Math.floor(bgSamples.length / 2);
    const bgRgb: [number, number, number] = [rs[mid], gs[mid], bs[mid]];

    // Interior contrasting pixels for ink color
    const candidates: Array<{ dist: number; rgb: [number, number, number] }> = [];
    const innerPadX = Math.min(padX, Math.floor(rw / 4));
    const innerPadY = Math.min(padY, Math.floor(rh / 4));
    const total = Math.max(1, (rw - innerPadX * 2) * (rh - innerPadY * 2));
    const stride = Math.max(1, Math.floor(total / 500));
    let seen = 0;

    for (let ly = innerPadY; ly < rh - innerPadY; ly++) {
      for (let lx = innerPadX; lx < rw - innerPadX; lx++) {
        seen++;
        if (seen % stride !== 0) continue;
        const c = readPx(lx, ly);
        const dist = colorDist(c, bgRgb);
        if (dist > 32) candidates.push({ dist, rgb: c });
      }
    }

    let textColor = "#0F172A";
    if (candidates.length > 0) {
      candidates.sort((a, b) => b.dist - a.dist);
      const take = Math.max(1, Math.min(24, Math.ceil(candidates.length * 0.25)));
      let sr = 0;
      let sg = 0;
      let sb = 0;
      for (let i = 0; i < take; i++) {
        sr += candidates[i].rgb[0];
        sg += candidates[i].rgb[1];
        sb += candidates[i].rgb[2];
      }
      textColor = rgbToHex(sr / take, sg / take, sb / take);
    }

    return {
      textColor,
      bgColor: rgbToHex(bgRgb[0], bgRgb[1], bgRgb[2]),
    };
  } catch {
    return { textColor: "#0F172A", bgColor: "#FFFFFF" };
  }
}

/**
 * Merges fragmented PDF.js text runs on the same baseline into clean,
 * clickable phrases/lines so editing text feels natural and effortless.
 */
function groupTextRunsIntoLines(
  rawRuns: Array<{
    str: string;
    x: number;
    y: number;
    w: number;
    h: number;
    fontSize: number;
    baselineRatioY: number;
    fontFamily: FontFamilyKey;
    bold: boolean;
    italic: boolean;
    detectedFontLabel: string;
  }>,
  pageNumber: number,
  baseWidth: number,
  baseHeight: number
): DetectedTextBlock[] {
  if (rawRuns.length === 0) return [];

  // Sort top-to-bottom (by baseline bucket), then left-to-right
  const sorted = [...rawRuns].sort((a, b) => {
    const dy = a.baselineRatioY - b.baselineRatioY;
    const tol = Math.max(a.fontSize, b.fontSize) / baseHeight * 0.45;
    if (Math.abs(dy) > tol) return dy;
    return a.x - b.x;
  });

  const groups: DetectedTextBlock[] = [];
  for (const run of sorted) {
    const prev = groups[groups.length - 1];
    const gapPx = prev ? (run.x - (prev.x + prev.w)) * baseWidth : Infinity;
    const sameLine =
      prev &&
      Math.abs(run.baselineRatioY - prev.baselineRatioY) * baseHeight <=
        Math.max(run.fontSize, prev.fontSize) * 0.42;
    const sameStyle =
      prev &&
      prev.fontFamily === run.fontFamily &&
      prev.bold === run.bold &&
      prev.italic === run.italic &&
      Math.abs(prev.fontSize - run.fontSize) <= Math.max(2, prev.fontSize * 0.18);
    const closeEnough = prev && gapPx >= -run.fontSize * 0.6 && gapPx <= Math.max(run.fontSize, prev.fontSize) * 2.2;

    if (prev && sameLine && sameStyle && closeEnough) {
      const needsSpace =
        gapPx > Math.max(run.fontSize, prev.fontSize) * 0.22 &&
        !prev.str.endsWith(" ") &&
        !run.str.startsWith(" ");
      prev.str = `${prev.str}${needsSpace ? " " : ""}${run.str}`;
      const newRight = Math.max(prev.x + prev.w, run.x + run.w);
      const newTop = Math.min(prev.y, run.y);
      const newBottom = Math.max(prev.y + prev.h, run.y + run.h);
      prev.w = newRight - prev.x;
      prev.y = newTop;
      prev.h = newBottom - newTop;
    } else {
      groups.push({
        id: `line_${pageNumber}_${groups.length}`,
        page: pageNumber,
        str: run.str,
        x: run.x,
        y: run.y,
        w: run.w,
        h: run.h,
        fontSize: run.fontSize,
        fontFamily: run.fontFamily,
        bold: run.bold,
        italic: run.italic,
        detectedFontLabel: run.detectedFontLabel,
        baselineRatioY: run.baselineRatioY,
      });
    }
  }

  return groups;
}

function getBounds(a: Annotation): { x: number; y: number; w: number; h: number } {
  if (a.type === "draw") {
    const xs = a.points.map((p) => p.x);
    const ys = a.points.map((p) => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return {
      x: minX,
      y: minY,
      w: Math.max(0.02, maxX - minX),
      h: Math.max(0.02, maxY - minY),
    };
  }
  if (a.type === "text") {
    if (a.coverBox) {
      return {
        x: a.x,
        y: a.y,
        w: Math.max(a.coverBox.w, Math.min(0.9 - a.x, a.text.length * (a.fontSize / 1000))),
        h: Math.max(a.coverBox.h, (a.fontSize * 1.25) / 792),
      };
    }
    const approxW = Math.max(0.06, Math.min(0.85, a.text.length * (a.fontSize / 1000)));
    const approxH = Math.max(0.025, (a.fontSize * 1.35) / 792);
    return { x: a.x, y: a.y, w: approxW, h: approxH };
  }
  return { x: a.x, y: a.y, w: a.w, h: a.h };
}

function hitTest(a: Annotation, px: number, py: number): boolean {
  const b = getBounds(a);
  const pad = 0.012;
  return px >= b.x - pad && px <= b.x + b.w + pad && py >= b.y - pad && py <= b.y + b.h + pad;
}

export function PdfEditorTool({ initialTool = "edit-text" }: { initialTool?: EditorTool } = {}) {
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [pdfDoc, setPdfDoc] = useState<import("pdfjs-dist").PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1.15);
  const [basePageSize, setBasePageSize] = useState({ width: 612, height: 792 });
  const [pageRotations, setPageRotations] = useState<Record<number, number>>({});
  const [thumbnails, setThumbnails] = useState<Record<number, string>>({});
  const [showThumbs, setShowThumbs] = useState(true);
  const [showTextHints, setShowTextHints] = useState(true);

  const [tool, setTool] = useState<EditorTool>(initialTool);
  const [textColor, setTextColor] = useState("#0F172A");
  const [fontSize, setFontSize] = useState(15);
  const [fontFamily, setFontFamily] = useState<FontFamilyKey>("sans");
  const [fontBold, setFontBold] = useState(false);
  const [fontItalic, setFontItalic] = useState(false);
  const [drawColor, setDrawColor] = useState("#1D4ED8");
  const [strokeWidth, setStrokeWidth] = useState(3);
  const [highlightColor, setHighlightColor] = useState("#FACC15");

  const [detectedBlocks, setDetectedBlocks] = useState<DetectedTextBlock[]>([]);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [textEditor, setTextEditor] = useState<ActiveTextEditorState | null>(null);

  // Find & Replace
  const [showFindBar, setShowFindBar] = useState(false);
  const [findQuery, setFindQuery] = useState("");
  const [replaceQuery, setReplaceQuery] = useState("");
  const [findMessage, setFindMessage] = useState<string | null>(null);

  const [canvasDims, setCanvasDims] = useState({ width: 0, height: 0 });
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const pdfCanvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const pageViewportsRef = useRef<Record<number, import("pdfjs-dist").PageViewport>>({});

  const activeDrawRef = useRef<DrawAnnotation | null>(null);
  const [draftDraw, setDraftDraw] = useState<DrawAnnotation | null>(null);
  const activeRectRef = useRef<{ startX: number; startY: number } | null>(null);
  const [draftRect, setDraftRect] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
    type: "whiteout" | "highlight";
  } | null>(null);
  const dragMoveRef = useRef<{ id: string; lastX: number; lastY: number } | null>(null);
  const resizeRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const flashSuccess = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 2600);
  };

  const handleUploadPdf = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please select a valid PDF file.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const rawBytes = new Uint8Array(await file.arrayBuffer());
      const pdfjs = await loadPdfJs();
      const doc = await pdfjs.getDocument(buildPdfDocumentParams(rawBytes)).promise;
      pageViewportsRef.current = {};
      setPdfBytes(rawBytes);
      setPdfDoc(doc);
      setFileName(file.name);
      setFileSize(file.size);
      setNumPages(doc.numPages);
      setCurrentPage(1);
      setAnnotations([]);
      setPageRotations({});
      setThumbnails({});
      setSelectedId(null);
      setTextEditor(null);
      setTool("edit-text");
      // Auto-pick nice zoom fitting viewport width
      const p1 = await doc.getPage(1);
      const vp1 = p1.getViewport({ scale: 1 });
      const idealZoom = Math.min(1.4, Math.max(0.75, (Math.min(window.innerWidth - 100, 820)) / vp1.width));
      setZoom(Number(idealZoom.toFixed(2)));
    } catch (err) {
      console.error(err);
      setError("Could not open this PDF. It may be corrupted or password-protected.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Generate crisp low-res thumbnails for the sidebar (first 24 pages)
  useEffect(() => {
    if (!pdfDoc) return;
    let cancelled = false;

    const buildThumbs = async () => {
      const maxThumbs = Math.min(pdfDoc.numPages, 24);
      const next: Record<number, string> = {};
      for (let i = 1; i <= maxThumbs; i++) {
        if (cancelled) return;
        try {
          const p = await pdfDoc.getPage(i);
          const vp = p.getViewport({ scale: 0.2 });
          const c = document.createElement("canvas");
          c.width = Math.max(1, Math.ceil(vp.width));
          c.height = Math.max(1, Math.ceil(vp.height));
          const cx = c.getContext("2d");
          if (cx) {
            cx.fillStyle = "#FFFFFF";
            cx.fillRect(0, 0, c.width, c.height);
          }
          await p.render({ canvas: c, viewport: vp }).promise;
          next[i] = c.toDataURL("image/jpeg", 0.68);
          setThumbnails((prev) => ({ ...prev, [i]: next[i] }));
        } catch {
          // ignore individual thumb failure
        }
      }
    };

    buildThumbs();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc]);

  // FIXED Retina-exact PDF render (NO double-DPR transform!) + line-grouped text detection
  useEffect(() => {
    if (!pdfDoc || !pdfCanvasRef.current) return;
    let cancelled = false;
    let renderTask: import("pdfjs-dist").RenderTask | null = null;

    const renderAndDetect = async () => {
      try {
        const pdfjs = await loadPdfJs();
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled || !pdfCanvasRef.current) return;

        // Always edit in natural PDF page orientation so pdf-lib export aligns 100%!
        const baseViewport = page.getViewport({ scale: 1 });
        pageViewportsRef.current[currentPage] = baseViewport;
        setBasePageSize({ width: baseViewport.width, height: baseViewport.height });

        const cssViewport = page.getViewport({ scale: zoom });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const renderViewport = page.getViewport({ scale: zoom * dpr });

        const canvas = pdfCanvasRef.current;
        canvas.width = Math.ceil(renderViewport.width);
        canvas.height = Math.ceil(renderViewport.height);
        canvas.style.width = `${Math.ceil(cssViewport.width)}px`;
        canvas.style.height = `${Math.ceil(cssViewport.height)}px`;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (ctx) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        setCanvasDims({
          width: Math.ceil(cssViewport.width),
          height: Math.ceil(cssViewport.height),
        });

        renderTask = page.render({
          canvas,
          viewport: renderViewport,
        });
        await renderTask.promise;

        // Populate commonObjs so real PDF bold/italic/font descriptor flags are readable!
        try {
          await page.getOperatorList();
        } catch {
          // Non-fatal; falls back to style hints
        }

        // Extract and group existing PDF text runs into whole editable lines
        const textContent = await page.getTextContent();
        if (cancelled) return;

        const styles = (textContent.styles || {}) as Record<string, { fontFamily?: string }>;
        const runs: Array<{
          str: string;
          x: number;
          y: number;
          w: number;
          h: number;
          fontSize: number;
          baselineRatioY: number;
          fontFamily: FontFamilyKey;
          bold: boolean;
          italic: boolean;
          detectedFontLabel: string;
        }> = [];

        textContent.items.forEach((rawItem) => {
          if (!("str" in rawItem)) return;
          const str = rawItem.str;
          if (!str || !str.trim()) return;

          const tx = pdfjs.Util.transform(baseViewport.transform, rawItem.transform);
          const fontHeight = Math.hypot(tx[2], tx[3]) || Math.abs(rawItem.height) || 12;
          const baselineX = tx[4];
          const baselineY = tx[5];
          const topY = baselineY - fontHeight * 0.85;
          const rawW = rawItem.width > 0 ? rawItem.width : str.length * fontHeight * 0.52;

          const x = Math.max(0, Math.min(0.99, baselineX / baseViewport.width));
          const y = Math.max(0, Math.min(0.99, topY / baseViewport.height));
          const w = Math.max(0.01, Math.min(1 - x, rawW / baseViewport.width));
          const h = Math.max(0.012, Math.min(1 - y, (fontHeight * 1.18) / baseViewport.height));

          const styleObj = styles[rawItem.fontName];
          let realFontMeta: {
            name?: string;
            loadedName?: string;
            bold?: boolean;
            italic?: boolean;
          } | null = null;
          try {
            if (page.commonObjs.has(rawItem.fontName)) {
              realFontMeta = page.commonObjs.get(rawItem.fontName) as {
                name?: string;
                loadedName?: string;
                bold?: boolean;
                italic?: boolean;
              };
            }
          } catch {
            realFontMeta = null;
          }

          const hintName = [
            rawItem.fontName || "",
            realFontMeta?.name || "",
            realFontMeta?.loadedName || "",
          ].join(" ");
          const fontInfo = detectFontStyle(hintName, styleObj?.fontFamily || "");

          // Override bold/italic directly from parsed PDF font descriptor flags when available
          const finalBold =
            typeof realFontMeta?.bold === "boolean" ? realFontMeta.bold : fontInfo.bold;
          const finalItalic =
            typeof realFontMeta?.italic === "boolean" ? realFontMeta.italic : fontInfo.italic;
          const famLabel =
            fontInfo.fontFamily === "serif"
              ? "Serif"
              : fontInfo.fontFamily === "mono"
              ? "Mono"
              : "Sans";
          const weightLabel =
            finalBold && finalItalic
              ? "Bold Italic"
              : finalBold
              ? "Bold"
              : finalItalic
              ? "Italic"
              : "Regular";

          runs.push({
            str,
            x,
            y,
            w,
            h,
            fontSize: fontHeight,
            baselineRatioY: baselineY / baseViewport.height,
            fontFamily: fontInfo.fontFamily,
            bold: finalBold,
            italic: finalItalic,
            detectedFontLabel: `${famLabel} · ${weightLabel}`,
          });
        });

        const grouped = groupTextRunsIntoLines(
          runs,
          currentPage,
          baseViewport.width,
          baseViewport.height
        );
        setDetectedBlocks(grouped);
      } catch (err: unknown) {
        if (
          err &&
          typeof err === "object" &&
          "name" in err &&
          (err as { name: string }).name === "RenderingCancelledException"
        ) {
          return;
        }
        console.error(err);
      }
    };

    renderAndDetect();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [pdfDoc, currentPage, zoom]);

  const pageAnnotations = useMemo(
    () => annotations.filter((a) => a.page === currentPage),
    [annotations, currentPage]
  );

  const handleUndoPage = useCallback(() => {
    setAnnotations((prev) => {
      for (let i = prev.length - 1; i >= 0; i--) {
        if (prev[i].page === currentPage) {
          const removedId = prev[i].id;
          if (selectedId === removedId) setSelectedId(null);
          return [...prev.slice(0, i), ...prev.slice(i + 1)];
        }
      }
      return prev;
    });
  }, [currentPage, selectedId]);

  const handleDeleteSelected = useCallback(() => {
    if (!selectedId) return;
    setAnnotations((prev) => prev.filter((a) => a.id !== selectedId));
    setSelectedId(null);
  }, [selectedId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        handleUndoPage();
      } else if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        e.preventDefault();
        handleDeleteSelected();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f" && pdfDoc) {
        e.preventDefault();
        setShowFindBar((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleUndoPage, handleDeleteSelected, selectedId, pdfDoc]);

  const getNormPoint = (e: React.PointerEvent<HTMLDivElement>): { x: number; y: number } => {
    const rect = overlayRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    };
  };

  const openDetectedBlockEditor = (block: DetectedTextBlock) => {
    const existingAnn = pageAnnotations.find(
      (a): a is TextAnnotation => a.type === "text" && a.sourceBlockId === block.id
    );
    if (existingAnn) {
      setTextEditor({
        mode: "edit-existing-ann",
        editingAnnId: existingAnn.id,
        x: existingAnn.x,
        y: existingAnn.y,
        text: existingAnn.text,
        fontSize: existingAnn.fontSize,
        fontFamily: existingAnn.fontFamily,
        bold: existingAnn.bold,
        italic: existingAnn.italic,
        color: existingAnn.color,
        bgColor: existingAnn.bgColor || "#FFFFFF",
        coverBox: existingAnn.coverBox,
        baselineRatioY: existingAnn.baselineRatioY,
        detectedFontLabel: existingAnn.originalFontLabel || block.detectedFontLabel,
        sourceBlockId: block.id,
      });
      return;
    }

    const sampled = pdfCanvasRef.current
      ? sampleTextColors(pdfCanvasRef.current, {
          x: block.x,
          y: block.y,
          w: block.w,
          h: block.h,
        })
      : { textColor: "#0F172A", bgColor: "#FFFFFF" };

    setTextEditor({
      mode: "replace",
      x: block.x,
      y: block.y,
      text: block.str,
      fontSize: Math.max(6, Math.round(block.fontSize * 10) / 10),
      fontFamily: block.fontFamily,
      bold: block.bold,
      italic: block.italic,
      color: sampled.textColor,
      bgColor: sampled.bgColor,
      coverBox: { x: block.x, y: block.y, w: block.w, h: block.h },
      baselineRatioY: block.baselineRatioY,
      detectedFontLabel: block.detectedFontLabel,
      sourceBlockId: block.id,
    });
  };

  const handleFindReplacePage = () => {
    const needle = findQuery;
    if (!needle) return;
    let count = 0;

    setAnnotations((prev) => {
      const next = [...prev];
      // Update any existing edited text annotations first
      for (let i = 0; i < next.length; i++) {
        const a = next[i];
        if (a.page === currentPage && a.type === "text" && a.text.includes(needle)) {
          next[i] = { ...a, text: a.text.split(needle).join(replaceQuery) };
          count++;
        }
      }

      const alreadyReplaced = new Set(
        next
          .filter((a): a is TextAnnotation => a.page === currentPage && a.type === "text" && Boolean(a.sourceBlockId))
          .map((a) => a.sourceBlockId!)
      );

      for (const blk of detectedBlocks) {
        if (alreadyReplaced.has(blk.id)) continue;
        if (blk.str.includes(needle)) {
          const sampled = pdfCanvasRef.current
            ? sampleTextColors(pdfCanvasRef.current, blk)
            : { textColor: "#0F172A", bgColor: "#FFFFFF" };
          next.push({
            id: uid("rep"),
            page: currentPage,
            type: "text",
            x: blk.x,
            y: blk.y,
            text: blk.str.split(needle).join(replaceQuery),
            fontSize: Math.max(6, Math.round(blk.fontSize * 10) / 10),
            fontFamily: blk.fontFamily,
            bold: blk.bold,
            italic: blk.italic,
            color: sampled.textColor,
            bgColor: sampled.bgColor,
            coverBox: { x: blk.x, y: blk.y, w: blk.w, h: blk.h },
            baselineRatioY: blk.baselineRatioY,
            originalFontLabel: blk.detectedFontLabel,
            sourceBlockId: blk.id,
          });
          count++;
        }
      }
      return next;
    });

    setFindMessage(
      count > 0
        ? `Replaced ${count} match${count === 1 ? "" : "es"} on page ${currentPage}!`
        : `No matches for "${needle}" on page ${currentPage}.`
    );
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!overlayRef.current || textEditor) return;
    const pt = getNormPoint(e);

    if (tool === "edit-text") {
      for (let i = pageAnnotations.length - 1; i >= 0; i--) {
        const ann = pageAnnotations[i];
        if (ann.type === "text" && hitTest(ann, pt.x, pt.y)) {
          setTextEditor({
            mode: "edit-existing-ann",
            editingAnnId: ann.id,
            x: ann.x,
            y: ann.y,
            text: ann.text,
            fontSize: ann.fontSize,
            fontFamily: ann.fontFamily,
            bold: ann.bold,
            italic: ann.italic,
            color: ann.color,
            bgColor: ann.bgColor || "#FFFFFF",
            coverBox: ann.coverBox,
            baselineRatioY: ann.baselineRatioY,
            detectedFontLabel: ann.originalFontLabel,
            sourceBlockId: ann.sourceBlockId,
          });
          return;
        }
      }
      return;
    }

    if (tool === "select") {
      for (let i = pageAnnotations.length - 1; i >= 0; i--) {
        const ann = pageAnnotations[i];
        if (hitTest(ann, pt.x, pt.y)) {
          setSelectedId(ann.id);
          dragMoveRef.current = { id: ann.id, lastX: pt.x, lastY: pt.y };
          overlayRef.current.setPointerCapture(e.pointerId);
          return;
        }
      }
      setSelectedId(null);
      return;
    }

    if (tool === "text") {
      setTextEditor({
        mode: "new",
        x: Math.min(pt.x, 0.78),
        y: Math.min(pt.y, 0.92),
        text: "",
        fontSize,
        fontFamily,
        bold: fontBold,
        italic: fontItalic,
        color: textColor,
        bgColor: "#FFFFFF",
      });
      return;
    }

    if (tool === "draw") {
      overlayRef.current.setPointerCapture(e.pointerId);
      const newStroke: DrawAnnotation = {
        id: uid("draw"),
        page: currentPage,
        type: "draw",
        points: [pt],
        color: drawColor,
        strokeWidth,
      };
      activeDrawRef.current = newStroke;
      setDraftDraw(newStroke);
      return;
    }

    if (tool === "whiteout" || tool === "highlight") {
      overlayRef.current.setPointerCapture(e.pointerId);
      activeRectRef.current = { startX: pt.x, startY: pt.y };
      setDraftRect({ x: pt.x, y: pt.y, w: 0, h: 0, type: tool });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const pt = getNormPoint(e);

    if (resizeRef.current) {
      const { id, startX, startY, origW, origH } = resizeRef.current;
      const dx = pt.x - startX;
      const dy = pt.y - startY;
      setAnnotations((prev) =>
        prev.map((a) => {
          if (
            a.id !== id ||
            (a.type !== "image" && a.type !== "whiteout" && a.type !== "highlight")
          ) {
            return a;
          }
          return {
            ...a,
            w: Math.max(0.02, Math.min(1 - a.x, origW + dx)),
            h: Math.max(0.015, Math.min(1 - a.y, origH + dy)),
          };
        })
      );
      return;
    }

    if (dragMoveRef.current) {
      const dx = pt.x - dragMoveRef.current.lastX;
      const dy = pt.y - dragMoveRef.current.lastY;
      const targetId = dragMoveRef.current.id;
      dragMoveRef.current.lastX = pt.x;
      dragMoveRef.current.lastY = pt.y;

      setAnnotations((prev) =>
        prev.map((a) => {
          if (a.id !== targetId) return a;
          if (a.type === "draw") {
            return {
              ...a,
              points: a.points.map((p) => ({
                x: Math.max(0, Math.min(1, p.x + dx)),
                y: Math.max(0, Math.min(1, p.y + dy)),
              })),
            };
          }
          if (a.type === "text") {
            const newY = Math.max(0, Math.min(0.95, a.y + dy));
            return {
              ...a,
              x: Math.max(0, Math.min(0.95, a.x + dx)),
              y: newY,
              baselineRatioY:
                a.baselineRatioY !== undefined ? a.baselineRatioY + dy : undefined,
            };
          }
          return {
            ...a,
            x: Math.max(0, Math.min(1 - a.w, a.x + dx)),
            y: Math.max(0, Math.min(1 - a.h, a.y + dy)),
          };
        })
      );
      return;
    }

    if (activeDrawRef.current) {
      const updated: DrawAnnotation = {
        ...activeDrawRef.current,
        points: [...activeDrawRef.current.points, pt],
      };
      activeDrawRef.current = updated;
      setDraftDraw(updated);
      return;
    }

    if (activeRectRef.current && (tool === "whiteout" || tool === "highlight")) {
      const x = Math.min(activeRectRef.current.startX, pt.x);
      const y = Math.min(activeRectRef.current.startY, pt.y);
      const w = Math.abs(pt.x - activeRectRef.current.startX);
      const h = Math.abs(pt.y - activeRectRef.current.startY);
      setDraftRect({ x, y, w, h, type: tool });
    }
  };

  const handlePointerUp = () => {
    resizeRef.current = null;
    dragMoveRef.current = null;

    if (activeDrawRef.current) {
      const finished = activeDrawRef.current;
      activeDrawRef.current = null;
      setDraftDraw(null);
      if (finished.points.length >= 2) {
        setAnnotations((prev) => [...prev, finished]);
        setSelectedId(finished.id);
      }
      return;
    }

    if (activeRectRef.current && draftRect) {
      const r = draftRect;
      activeRectRef.current = null;
      setDraftRect(null);
      if (r.w > 0.01 && r.h > 0.008) {
        const newRect: RectAnnotation = {
          id: uid(r.type),
          page: currentPage,
          type: r.type,
          x: r.x,
          y: r.y,
          w: r.w,
          h: r.h,
          color: r.type === "whiteout" ? "#FFFFFF" : highlightColor,
        };
        setAnnotations((prev) => [...prev, newRect]);
        setSelectedId(newRect.id);
      }
    }
  };

  const confirmTextEditor = () => {
    if (!textEditor) return;
    if (textEditor.mode === "edit-existing-ann" && textEditor.editingAnnId) {
      setAnnotations((prev) =>
        prev.map((a) => {
          if (a.id !== textEditor.editingAnnId || a.type !== "text") return a;
          return {
            ...a,
            text: textEditor.text,
            fontSize: textEditor.fontSize,
            fontFamily: textEditor.fontFamily,
            bold: textEditor.bold,
            italic: textEditor.italic,
            color: textEditor.color,
            bgColor: textEditor.bgColor,
          };
        })
      );
      setSelectedId(textEditor.editingAnnId);
    } else if (textEditor.text.trim() || textEditor.mode === "replace") {
      const ann: TextAnnotation = {
        id: uid("txt"),
        page: currentPage,
        type: "text",
        x: textEditor.x,
        y: textEditor.y,
        text: textEditor.text,
        fontSize: textEditor.fontSize,
        fontFamily: textEditor.fontFamily,
        bold: textEditor.bold,
        italic: textEditor.italic,
        color: textEditor.color,
        coverBox: textEditor.coverBox,
        bgColor: textEditor.mode === "replace" ? textEditor.bgColor : undefined,
        baselineRatioY: textEditor.baselineRatioY,
        originalFontLabel: textEditor.detectedFontLabel,
        sourceBlockId: textEditor.sourceBlockId,
      };
      setAnnotations((prev) => [...prev, ann]);
      setSelectedId(ann.id);
    }
    setTextEditor(null);
  };

  const handleStampImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const mimeType =
      file.type === "image/png" || file.name.toLowerCase().endsWith(".png")
        ? "image/png"
        : "image/jpeg";

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const img = new Image();
      img.onload = () => {
        const aspect = img.naturalHeight / (img.naturalWidth || 1);
        const w = 0.24;
        const h = Math.min(
          0.45,
          Math.max(0.05, w * aspect * (basePageSize.width / basePageSize.height))
        );
        const ann: ImageAnnotation = {
          id: uid("img"),
          page: currentPage,
          type: "image",
          x: 0.38,
          y: 0.4,
          w,
          h,
          dataUrl,
          mimeType,
        };
        setAnnotations((prev) => [...prev, ann]);
        setSelectedId(ann.id);
        setTool("select");
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleExportPdf = async () => {
    if (!pdfBytes) return;
    setExporting(true);
    setError(null);
    try {
      const outDoc = await PDFDocument.load(copyUint8Array(pdfBytes), {
        ignoreEncryption: true,
      });
      const fontCache = new Map<StandardFonts, PDFFont>();
      const getFont = async (sf: StandardFonts) => {
        if (!fontCache.has(sf)) {
          fontCache.set(sf, await outDoc.embedFont(sf));
        }
        return fontCache.get(sf)!;
      };

      const pages = outDoc.getPages();

      // Preload base viewports for every page that has annotations (exact CropBox/MediaBox mapping)
      const exportViewports = new Map<number, import("pdfjs-dist").PageViewport>();
      if (pdfDoc) {
        const touchedPages = Array.from(new Set(annotations.map((a) => a.page)));
        for (const pNum of touchedPages) {
          const cached = pageViewportsRef.current[pNum];
          if (cached) {
            exportViewports.set(pNum, cached);
          } else {
            try {
              const p = await pdfDoc.getPage(pNum);
              exportViewports.set(pNum, p.getViewport({ scale: 1 }));
            } catch {
              // fallback handled below
            }
          }
        }
      }

      const mapPoint = (
        pageNum: number,
        width: number,
        height: number,
        nx: number,
        ny: number
      ): { x: number; y: number } => {
        const vp = exportViewports.get(pageNum);
        if (vp) {
          const pt = vp.convertToPdfPoint(nx * vp.width, ny * vp.height);
          return { x: pt[0], y: pt[1] };
        }
        return { x: nx * width, y: height - ny * height };
      };

      const mapRect = (
        pageNum: number,
        width: number,
        height: number,
        nx: number,
        ny: number,
        nw: number,
        nh: number
      ): { x: number; y: number; w: number; h: number } => {
        const a = mapPoint(pageNum, width, height, nx, ny);
        const b = mapPoint(pageNum, width, height, nx + nw, ny + nh);
        return {
          x: Math.min(a.x, b.x),
          y: Math.min(a.y, b.y),
          w: Math.abs(b.x - a.x),
          h: Math.abs(b.y - a.y),
        };
      };

      for (const ann of annotations) {
        const page = pages[ann.page - 1];
        if (!page) continue;
        const { width, height } = page.getSize();

        if (ann.type === "whiteout") {
          const r = mapRect(ann.page, width, height, ann.x, ann.y, ann.w, ann.h);
          page.drawRectangle({
            x: r.x,
            y: r.y,
            width: r.w,
            height: r.h,
            color: rgb(1, 1, 1),
            opacity: 1,
          });
        } else if (ann.type === "highlight") {
          const c = hexToRgbValues(ann.color);
          const r = mapRect(ann.page, width, height, ann.x, ann.y, ann.w, ann.h);
          page.drawRectangle({
            x: r.x,
            y: r.y,
            width: r.w,
            height: r.h,
            color: rgb(c.r, c.g, c.b),
            opacity: 0.34,
          });
        } else if (ann.type === "text") {
          if (ann.coverBox) {
            const bg = hexToRgbValues(ann.bgColor || "#FFFFFF");
            const r = mapRect(
              ann.page,
              width,
              height,
              ann.coverBox.x,
              ann.coverBox.y,
              ann.coverBox.w,
              ann.coverBox.h
            );
            const padX = 2;
            const padY = 2;
            page.drawRectangle({
              x: r.x - padX,
              y: r.y - padY,
              width: r.w + padX * 2,
              height: r.h + padY * 2,
              color: rgb(bg.r, bg.g, bg.b),
              opacity: 1,
            });
          }

          if (ann.text) {
            const c = hexToRgbValues(ann.color);
            const sf = pickStandardFont(ann.fontFamily, ann.bold, ann.italic);
            const font = await getFont(sf);
            const safeText = sanitizeForWinAnsi(ann.text, font);
            const lines = safeText.split("\n");
            const normBaselineY =
              ann.baselineRatioY !== undefined
                ? ann.baselineRatioY
                : ann.y + (ann.fontSize * 0.85) / height;
            const origin = mapPoint(ann.page, width, height, ann.x, normBaselineY);

            lines.forEach((line, idx) => {
              page.drawText(line, {
                x: origin.x,
                y: origin.y - idx * ann.fontSize * 1.2,
                size: ann.fontSize,
                font,
                color: rgb(c.r, c.g, c.b),
              });
            });
          }
        } else if (ann.type === "draw") {
          const c = hexToRgbValues(ann.color);
          const thickness = (ann.strokeWidth / 612) * width;
          for (let i = 1; i < ann.points.length; i++) {
            const s = mapPoint(ann.page, width, height, ann.points[i - 1].x, ann.points[i - 1].y);
            const e = mapPoint(ann.page, width, height, ann.points[i].x, ann.points[i].y);
            page.drawLine({
              start: s,
              end: e,
              thickness: Math.max(0.8, thickness),
              color: rgb(c.r, c.g, c.b),
              lineCap: LineCapStyle.Round,
            });
          }
        } else if (ann.type === "image") {
          const res = await fetch(ann.dataUrl);
          const imgBytes = new Uint8Array(await res.arrayBuffer());
          const embedded =
            ann.mimeType === "image/png"
              ? await outDoc.embedPng(imgBytes)
              : await outDoc.embedJpg(imgBytes);
          const r = mapRect(ann.page, width, height, ann.x, ann.y, ann.w, ann.h);
          page.drawImage(embedded, {
            x: r.x,
            y: r.y,
            width: r.w,
            height: r.h,
          });
        }
      }

      // Apply user page rotations AFTER drawing annotations so coordinates match 100%!
      Object.entries(pageRotations).forEach(([pageNumStr, delta]) => {
        const page = pages[Number(pageNumStr) - 1];
        if (page && delta) {
          const cur = page.getRotation().angle;
          page.setRotation(degrees((cur + delta) % 360));
        }
      });

      const modifiedBytes = await outDoc.save();
      const blob = new Blob([modifiedBytes.buffer as ArrayBuffer], {
        type: "application/pdf",
      });
      downloadBlob(blob, `${sanitizeFilename(fileName, "edited")}-edited.pdf`);
      flashSuccess("Edited PDF downloaded cleanly!");
    } catch (err) {
      console.error(err);
      setError("Failed to export edited PDF. Please check your edits and try again.");
    } finally {
      setExporting(false);
    }
  };

  if (!pdfDoc) {
    return (
      <div className="space-y-4">
        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {loading ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] py-20">
            <Loader2 className="h-9 w-9 animate-spin text-[#2563EB]" />
            <p className="mt-3 text-sm font-semibold text-[#0F172A]">
              Opening PDF &amp; detecting editable text lines…
            </p>
            <p className="mt-1 text-xs text-[#64748B]">Runs locally in your browser</p>
          </div>
        ) : (
          <Dropzone
            accept="application/pdf,.pdf"
            title="Drop your PDF here to edit text with a close font match"
            subtitle="Click any existing text line to edit inline (auto-matched font, bold/italic, size & colors), Find & Replace, sign, highlight, redact, rotate & export."
            buttonLabel="Upload PDF"
            onFiles={handleUploadPdf}
          />
        )}
      </div>
    );
  }

  const allDrawsToRender = draftDraw ? [...pageAnnotations, draftDraw] : pageAnnotations;
  const replacedBlockIds = new Set(
    pageAnnotations
      .filter((a): a is TextAnnotation => a.type === "text" && Boolean(a.sourceBlockId))
      .map((a) => a.sourceBlockId!)
  );
  const currentRot = pageRotations[currentPage] || 0;

  return (
    <div className="space-y-3.5">
      <input
        ref={imageInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg"
        className="hidden"
        onChange={handleStampImage}
      />

      {error && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </span>
          <button type="button" onClick={() => setError(null)}>
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {successToast && (
        <div className="flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#047857]">
          <Check className="h-4 w-4 text-[#10B981]" />
          {successToast}
        </div>
      )}

      {/* Top Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E8F0] pb-3.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setShowThumbs((v) => !v)}
            className="hidden md:inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] p-2 text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
            title="Toggle page thumbnails"
          >
            <PanelLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#0F172A] truncate">{fileName}</p>
            <p className="text-xs text-[#64748B]">
              {formatBytes(fileSize)} • {numPages} page{numPages > 1 ? "s" : ""} •{" "}
              <strong className="text-[#2563EB]">{detectedBlocks.length}</strong> editable lines on
              page {currentPage} • {annotations.length} edit
              {annotations.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFindBar((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              showFindBar
                ? "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]"
                : "border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            Find &amp; Replace
          </button>
          <button
            type="button"
            onClick={() => {
              setPdfDoc(null);
              setPdfBytes(null);
              setAnnotations([]);
              setDetectedBlocks([]);
              setThumbnails({});
              setSelectedId(null);
              setTextEditor(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
          >
            <FilePlus2 className="h-4 w-4" />
            New PDF
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-[#2563EB]/25 hover:from-[#1D4ED8] hover:to-[#4338CA] disabled:opacity-60 transition-all cursor-pointer"
          >
            {exporting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            Download PDF
          </button>
        </div>
      </div>

      {/* Find & Replace Drawer */}
      {showFindBar && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2.5">
          <input
            type="text"
            value={findQuery}
            onChange={(e) => setFindQuery(e.target.value)}
            placeholder="Find text on page…"
            className="flex-1 min-w-[140px] rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0F172A]"
          />
          <input
            type="text"
            value={replaceQuery}
            onChange={(e) => setReplaceQuery(e.target.value)}
            placeholder="Replace with…"
            className="flex-1 min-w-[140px] rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0F172A]"
          />
          <button
            type="button"
            onClick={handleFindReplacePage}
            className="rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Replace All on Page {currentPage}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowFindBar(false);
              setFindMessage(null);
            }}
            className="rounded-lg p-1 text-[#475569] hover:bg-white/60 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          {findMessage && (
            <span className="w-full text-[11px] font-semibold text-[#1E40AF]">{findMessage}</span>
          )}
        </div>
      )}

      {/* Main Toolbar */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "edit-text", label: "Edit Text", icon: FilePenLine },
                { id: "select", label: "Select / Move", icon: MousePointer2 },
                { id: "text", label: "Add Text", icon: Type },
                { id: "draw", label: "Sign / Draw", icon: PenTool },
                { id: "whiteout", label: "Whiteout", icon: Square },
                { id: "highlight", label: "Highlight", icon: Highlighter },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tool === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTool(item.id);
                    setTextEditor(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white shadow-sm"
                      : "bg-white text-[#334155] border border-[#E2E8F0] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] border border-[#E2E8F0] hover:bg-[#EFF6FF] hover:text-[#2563EB] cursor-pointer"
            >
              <ImagePlus className="h-3.5 w-3.5" />
              Stamp Image
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {tool === "edit-text" && (
              <button
                type="button"
                onClick={() => setShowTextHints((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
                title="Show or hide editable text outlines"
              >
                {showTextHints ? <Eye className="h-3.5 w-3.5 text-[#2563EB]" /> : <EyeOff className="h-3.5 w-3.5" />}
                {showTextHints ? "Boxes On" : "Boxes Off"}
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                setPageRotations((prev) => ({
                  ...prev,
                  [currentPage]: ((prev[currentPage] || 0) + 90) % 360,
                }))
              }
              title="Rotate exported page 90° clockwise"
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" />
              {currentRot ? `${currentRot}°` : "Rotate"}
            </button>
            {selectedId && (
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            )}
            <button
              type="button"
              onClick={handleUndoPage}
              disabled={pageAnnotations.length === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#334155] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
            >
              <Undo2 className="h-3.5 w-3.5" />
              Undo
            </button>
          </div>
        </div>

        {/* Contextual Bar */}
        <div className="flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-2 text-xs text-[#475569]">
          {tool === "edit-text" && (
            <span className="inline-flex items-center gap-1.5 text-[#1E40AF] font-medium">
              <Sparkles className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
              {detectedBlocks.length > 0
                ? "Click any outlined line of text below to edit it in matched font, bold/italic, size & color."
                : "No selectable text found on this page (it may be a scanned image). Use Whiteout + Add Text or OCR instead."}
            </span>
          )}

          {tool === "text" && (
            <>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value as FontFamilyKey)}
                className="rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-medium text-[#0F172A]"
              >
                <option value="sans">Sans (Helvetica)</option>
                <option value="serif">Serif (Times)</option>
                <option value="mono">Mono (Courier)</option>
              </select>
              <button
                type="button"
                onClick={() => setFontBold((b) => !b)}
                className={`rounded-lg p-1.5 border cursor-pointer ${
                  fontBold ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-white border-[#CBD5E1]"
                }`}
              >
                <Bold className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setFontItalic((it) => !it)}
                className={`rounded-lg p-1.5 border cursor-pointer ${
                  fontItalic ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-white border-[#CBD5E1]"
                }`}
              >
                <Italic className="h-3.5 w-3.5" />
              </button>
              <label className="flex items-center gap-1.5">
                <span>Size</span>
                <input
                  type="number"
                  min={6}
                  max={72}
                  value={fontSize}
                  onChange={(e) => setFontSize(Math.max(6, Math.min(72, Number(e.target.value))))}
                  className="w-14 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-xs"
                />
              </label>
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="h-7 w-9 rounded border border-[#CBD5E1] cursor-pointer bg-white"
              />
              <span className="text-[#64748B]">Click anywhere on the page to insert text.</span>
            </>
          )}

          {tool === "draw" && (
            <>
              <input
                type="color"
                value={drawColor}
                onChange={(e) => setDrawColor(e.target.value)}
                className="h-7 w-9 rounded border border-[#CBD5E1] cursor-pointer bg-white"
              />
              {["#0F172A", "#1D4ED8", "#DC2626", "#059669"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setDrawColor(c)}
                  className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                    drawColor === c ? "border-[#2563EB] scale-110" : "border-white shadow"
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <label className="flex items-center gap-2">
                <span>Width: {strokeWidth}px</span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={strokeWidth}
                  onChange={(e) => setStrokeWidth(Number(e.target.value))}
                  className="w-24 accent-[#2563EB]"
                />
              </label>
            </>
          )}

          {tool === "highlight" && (
            <div className="flex flex-wrap items-center gap-2">
              {HIGHLIGHT_COLORS.map((h) => (
                <button
                  key={h.hex}
                  type="button"
                  onClick={() => setHighlightColor(h.hex)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                    highlightColor === h.hex ? "border-[#0F172A] bg-white" : "border-[#E2E8F0] bg-white/70"
                  }`}
                >
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: h.hex }} />
                  {h.label}
                </button>
              ))}
            </div>
          )}

          {tool === "whiteout" && (
            <span className="text-[#64748B]">Drag over text or numbers to cover with whiteout.</span>
          )}
          {tool === "select" && (
            <span className="text-[#64748B]">Drag to move • Drag corner dot to resize • Delete / Ctrl+Z</span>
          )}
        </div>
      </div>

      {/* Studio Layout: Thumbnails Sidebar + Canvas */}
      <div className="flex gap-3">
        {showThumbs && numPages > 1 && (
          <aside className="hidden md:flex flex-col gap-2.5 w-32 shrink-0 max-h-[760px] overflow-y-auto thin-scroll rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
            {Array.from({ length: numPages }, (_, i) => i + 1).map((pg) => {
              const active = pg === currentPage;
              const editCount = annotations.filter((a) => a.page === pg).length;
              return (
                <button
                  key={pg}
                  type="button"
                  onClick={() => {
                    setCurrentPage(pg);
                    setTextEditor(null);
                  }}
                  className={`relative rounded-xl border p-1.5 text-center transition-all cursor-pointer ${
                    active
                      ? "border-[#2563EB] bg-white ring-2 ring-[#2563EB]/25 shadow-sm"
                      : "border-[#E2E8F0] bg-white/70 hover:border-[#94A3B8]"
                  }`}
                >
                  {thumbnails[pg] ? (
                    <img loading="lazy" decoding="async"
                      src={thumbnails[pg]}
                      alt={`Page ${pg}`}
                      className="w-full rounded border border-[#E2E8F0] bg-white"
                    />
                  ) : (
                    <div className="aspect-[3/4] w-full rounded bg-[#E2E8F0]/60 flex items-center justify-center text-xs text-[#64748B]">
                      {pg}
                    </div>
                  )}
                  <span className="mt-1 block text-[10px] font-bold text-[#334155]">Page {pg}</span>
                  {editCount > 0 && (
                    <span className="absolute top-2 right-2 rounded-full bg-[#2563EB] px-1.5 py-0.5 text-[9px] font-bold text-white">
                      {editCount}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>
        )}

        {/* Canvas Container */}
        <div className="flex-1 min-w-0 space-y-3">
          {/* Page Nav & Zoom */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  setTextEditor(null);
                }}
                className="rounded-lg border border-[#E2E8F0] p-1.5 hover:bg-[#F8FAFC] disabled:opacity-40 cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 text-xs sm:text-sm font-medium text-[#0F172A]">
                Page <span className="font-bold">{currentPage}</span> of {numPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= numPages}
                onClick={() => {
                  setCurrentPage((p) => Math.min(numPages, p + 1));
                  setTextEditor(null);
                }}
                className="rounded-lg border border-[#E2E8F0] p-1.5 hover:bg-[#F8FAFC] disabled:opacity-40 cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.15).toFixed(2)))}
                className="rounded-lg border border-[#E2E8F0] p-1.5 hover:bg-[#F8FAFC] cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[48px] text-center text-xs font-semibold text-[#0F172A]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.15).toFixed(2)))}
                className="rounded-lg border border-[#E2E8F0] p-1.5 hover:bg-[#F8FAFC] cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="thin-scroll overflow-auto rounded-2xl border border-[#CBD5E1] bg-[#CBD5E1]/40 p-3 sm:p-6 flex justify-center">
            <div
              className="relative bg-white shadow-2xl select-none shrink-0"
              style={{
                width: canvasDims.width || undefined,
                height: canvasDims.height || undefined,
              }}
            >
              <canvas ref={pdfCanvasRef} className="block" />

              {/* Overlay */}
              <div
                ref={overlayRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`absolute inset-0 touch-none ${
                  tool === "select"
                    ? "cursor-default"
                    : tool === "text"
                    ? "cursor-text"
                    : tool === "edit-text"
                    ? "cursor-default"
                    : "cursor-crosshair"
                }`}
              >
                {/* Clickable Grouped Text Lines */}
                {tool === "edit-text" &&
                  detectedBlocks.map((blk) => {
                    if (replacedBlockIds.has(blk.id)) return null;
                    return (
                      <button
                        key={blk.id}
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          openDetectedBlockEditor(blk);
                        }}
                        title={`Edit: "${blk.str.slice(0, 40)}" (${blk.detectedFontLabel}, ${Math.round(blk.fontSize)}pt)`}
                        className={`absolute rounded-[2px] transition-colors cursor-text ${
                          showTextHints
                            ? "border border-dashed border-[#2563EB]/30 hover:border-[#2563EB] hover:bg-[#2563EB]/12"
                            : "border border-transparent hover:border-[#2563EB] hover:bg-[#2563EB]/10"
                        }`}
                        style={{
                          left: `${blk.x * 100}%`,
                          top: `${blk.y * 100}%`,
                          width: `${blk.w * 100}%`,
                          height: `${blk.h * 100}%`,
                        }}
                      />
                    );
                  })}

                {/* Vector Draw Layer */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 1000 1000"
                  preserveAspectRatio="none"
                >
                  {allDrawsToRender
                    .filter((a): a is DrawAnnotation => a.type === "draw")
                    .map((stroke) => {
                      const d = stroke.points
                        .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x * 1000} ${p.y * 1000}`)
                        .join(" ");
                      return (
                        <path
                          key={stroke.id}
                          d={d}
                          fill="none"
                          stroke={stroke.color}
                          strokeWidth={Math.max(1.5, stroke.strokeWidth * 1.4)}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      );
                    })}
                </svg>

                {/* Rendered Annotations */}
                {pageAnnotations.map((ann) => {
                  const isSelected = selectedId === ann.id;
                  if (ann.type === "whiteout") {
                    return (
                      <div
                        key={ann.id}
                        className={`absolute bg-white ${
                          isSelected ? "ring-2 ring-[#2563EB]" : "border border-slate-200/70"
                        } ${tool === "select" ? "cursor-move" : "pointer-events-none"}`}
                        style={{
                          left: `${ann.x * 100}%`,
                          top: `${ann.y * 100}%`,
                          width: `${ann.w * 100}%`,
                          height: `${ann.h * 100}%`,
                        }}
                      >
                        {isSelected && tool === "select" && (
                          <div
                            onPointerDown={(e) => {
                              e.stopPropagation();
                              const pt = getNormPoint(e);
                              resizeRef.current = {
                                id: ann.id,
                                startX: pt.x,
                                startY: pt.y,
                                origW: ann.w,
                                origH: ann.h,
                              };
                              overlayRef.current?.setPointerCapture(e.pointerId);
                            }}
                            className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#2563EB] cursor-nwse-resize shadow"
                          />
                        )}
                      </div>
                    );
                  }
                  if (ann.type === "highlight") {
                    return (
                      <div
                        key={ann.id}
                        className={`absolute ${isSelected ? "ring-2 ring-[#2563EB]" : ""} ${
                          tool === "select" ? "cursor-move" : "pointer-events-none"
                        }`}
                        style={{
                          left: `${ann.x * 100}%`,
                          top: `${ann.y * 100}%`,
                          width: `${ann.w * 100}%`,
                          height: `${ann.h * 100}%`,
                          backgroundColor: ann.color,
                          opacity: 0.34,
                        }}
                      >
                        {isSelected && tool === "select" && (
                          <div
                            onPointerDown={(e) => {
                              e.stopPropagation();
                              const pt = getNormPoint(e);
                              resizeRef.current = {
                                id: ann.id,
                                startX: pt.x,
                                startY: pt.y,
                                origW: ann.w,
                                origH: ann.h,
                              };
                              overlayRef.current?.setPointerCapture(e.pointerId);
                            }}
                            style={{ opacity: 1 }}
                            className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#2563EB] cursor-nwse-resize shadow"
                          />
                        )}
                      </div>
                    );
                  }
                  if (ann.type === "text") {
                    // Hide the stale annotation while actively editing it inline (live preview renders below)
                    if (textEditor?.mode === "edit-existing-ann" && textEditor.editingAnnId === ann.id) {
                      return null;
                    }
                    const scaledPx = canvasDims.width
                      ? (ann.fontSize / basePageSize.width) * canvasDims.width
                      : ann.fontSize;
                    return (
                      <div key={ann.id}>
                        {ann.coverBox && (
                          <div
                            className="pointer-events-none absolute"
                            style={{
                              left: `${Math.max(0, ann.coverBox.x * 100 - 0.3)}%`,
                              top: `${Math.max(0, ann.coverBox.y * 100 - 0.25)}%`,
                              width: `${ann.coverBox.w * 100 + 0.6}%`,
                              height: `${ann.coverBox.h * 100 + 0.5}%`,
                              backgroundColor: ann.bgColor || "#FFFFFF",
                            }}
                          />
                        )}
                        <div
                          onPointerDown={(e) => {
                            if (tool === "edit-text") e.stopPropagation();
                          }}
                          onClick={(e) => {
                            if (tool !== "edit-text") return;
                            e.stopPropagation();
                            setTextEditor({
                              mode: "edit-existing-ann",
                              editingAnnId: ann.id,
                              x: ann.x,
                              y: ann.y,
                              text: ann.text,
                              fontSize: ann.fontSize,
                              fontFamily: ann.fontFamily,
                              bold: ann.bold,
                              italic: ann.italic,
                              color: ann.color,
                              bgColor: ann.bgColor || "#FFFFFF",
                              coverBox: ann.coverBox,
                              baselineRatioY: ann.baselineRatioY,
                              detectedFontLabel: ann.originalFontLabel,
                              sourceBlockId: ann.sourceBlockId,
                            });
                          }}
                          className={`absolute whitespace-pre leading-[1.15] ${
                            isSelected
                              ? "ring-2 ring-[#2563EB] rounded-[2px]"
                              : tool === "edit-text"
                              ? "hover:ring-1 hover:ring-dashed hover:ring-[#2563EB]"
                              : ""
                          } ${
                            tool === "select"
                              ? "cursor-move"
                              : tool === "edit-text"
                              ? "cursor-text"
                              : "pointer-events-none"
                          }`}
                          style={{
                            left: `${ann.x * 100}%`,
                            top:
                              ann.baselineRatioY !== undefined
                                ? `${ann.baselineRatioY * 100}%`
                                : `${ann.y * 100}%`,
                            transform:
                              ann.baselineRatioY !== undefined ? "translateY(-82%)" : undefined,
                            fontSize: `${scaledPx}px`,
                            color: ann.color,
                            fontFamily: cssFontFamily(ann.fontFamily),
                            fontWeight: ann.bold ? 700 : 400,
                            fontStyle: ann.italic ? "italic" : "normal",
                          }}
                        >
                          {ann.text}
                        </div>
                      </div>
                    );
                  }
                  if (ann.type === "image") {
                    return (
                      <div
                        key={ann.id}
                        className={`absolute ${
                          isSelected ? "ring-2 ring-[#2563EB] ring-offset-1" : ""
                        } ${tool === "select" ? "cursor-move" : "pointer-events-none"}`}
                        style={{
                          left: `${ann.x * 100}%`,
                          top: `${ann.y * 100}%`,
                          width: `${ann.w * 100}%`,
                          height: `${ann.h * 100}%`,
                        }}
                      >
                        <img loading="lazy" decoding="async"
                          src={ann.dataUrl}
                          alt="Stamped signature or image"
                          draggable={false}
                          className="h-full w-full object-contain pointer-events-none"
                        />
                        {isSelected && tool === "select" && (
                          <div
                            onPointerDown={(e) => {
                              e.stopPropagation();
                              const pt = getNormPoint(e);
                              resizeRef.current = {
                                id: ann.id,
                                startX: pt.x,
                                startY: pt.y,
                                origW: ann.w,
                                origH: ann.h,
                              };
                              overlayRef.current?.setPointerCapture(e.pointerId);
                            }}
                            className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#2563EB] cursor-nwse-resize shadow"
                          />
                        )}
                      </div>
                    );
                  }
                  if (ann.type === "draw" && isSelected) {
                    const b = getBounds(ann);
                    return (
                      <div
                        key={`${ann.id}-sel`}
                        className="pointer-events-none absolute border-2 border-dashed border-[#2563EB] rounded"
                        style={{
                          left: `${b.x * 100}%`,
                          top: `${b.y * 100}%`,
                          width: `${b.w * 100}%`,
                          height: `${b.h * 100}%`,
                        }}
                      />
                    );
                  }
                  return null;
                })}

                {draftRect && (
                  <div
                    className="pointer-events-none absolute border border-[#2563EB]"
                    style={{
                      left: `${draftRect.x * 100}%`,
                      top: `${draftRect.y * 100}%`,
                      width: `${draftRect.w * 100}%`,
                      height: `${draftRect.h * 100}%`,
                      backgroundColor: draftRect.type === "whiteout" ? "#FFFFFF" : highlightColor,
                      opacity: draftRect.type === "whiteout" ? 0.92 : 0.4,
                    }}
                  />
                )}

                {/* Live WYSIWYG Preview directly on the PDF page while typing */}
                {textEditor && (
                  <div className="pointer-events-none">
                    {textEditor.coverBox && (
                      <div
                        className="absolute"
                        style={{
                          left: `${Math.max(0, textEditor.coverBox.x * 100 - 0.3)}%`,
                          top: `${Math.max(0, textEditor.coverBox.y * 100 - 0.25)}%`,
                          width: `${textEditor.coverBox.w * 100 + 0.6}%`,
                          height: `${textEditor.coverBox.h * 100 + 0.5}%`,
                          backgroundColor: textEditor.bgColor || "#FFFFFF",
                        }}
                      />
                    )}
                    <div
                      className="absolute whitespace-pre leading-[1.15] ring-2 ring-[#2563EB] rounded-[2px]"
                      style={{
                        left: `${textEditor.x * 100}%`,
                        top:
                          textEditor.baselineRatioY !== undefined
                            ? `${textEditor.baselineRatioY * 100}%`
                            : `${textEditor.y * 100}%`,
                        transform:
                          textEditor.baselineRatioY !== undefined ? "translateY(-82%)" : undefined,
                        fontSize: `${
                          canvasDims.width
                            ? (textEditor.fontSize / basePageSize.width) * canvasDims.width
                            : textEditor.fontSize
                        }px`,
                        color: textEditor.color,
                        fontFamily: cssFontFamily(textEditor.fontFamily),
                        fontWeight: textEditor.bold ? 700 : 400,
                        fontStyle: textEditor.italic ? "italic" : "normal",
                        backgroundColor:
                          textEditor.mode === "new" ? "rgba(255,255,255,0.65)" : undefined,
                      }}
                    >
                      {textEditor.text || " "}
                    </div>
                  </div>
                )}

                {/* Inline Matched-Font Text Editor Popover */}
                {textEditor && (
                  <div
                    onPointerDown={(e) => e.stopPropagation()}
                    className="absolute z-30 w-80 max-w-[92%] rounded-2xl border border-[#94A3B8] bg-white p-3.5 shadow-2xl space-y-2.5"
                    style={{
                      left: `${Math.min(textEditor.x * 100, Math.max(2, 50))}%`,
                      top: `${Math.min(textEditor.y * 100 + 3, 66)}%`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F172A]">
                        {textEditor.mode === "new" ? "Add New Text" : "Edit PDF Text"}
                      </span>
                      {textEditor.detectedFontLabel && (
                        <span className="rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                          {textEditor.detectedFontLabel} · {Math.round(textEditor.fontSize)}pt
                        </span>
                      )}
                    </div>

                    <textarea
                      autoFocus
                      rows={2}
                      value={textEditor.text}
                      onChange={(e) =>
                        setTextEditor((prev) => (prev ? { ...prev, text: e.target.value } : null))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          confirmTextEditor();
                        }
                        if (e.key === "Escape") setTextEditor(null);
                      }}
                      placeholder="Type replacement text..."
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      style={{
                        fontFamily: cssFontFamily(textEditor.fontFamily),
                        fontWeight: textEditor.bold ? 700 : 400,
                        fontStyle: textEditor.italic ? "italic" : "normal",
                      }}
                    />

                    <div className="flex flex-wrap items-center gap-1.5">
                      <select
                        value={textEditor.fontFamily}
                        onChange={(e) =>
                          setTextEditor((prev) =>
                            prev ? { ...prev, fontFamily: e.target.value as FontFamilyKey } : null
                          )
                        }
                        className="rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-medium"
                      >
                        <option value="sans">Sans</option>
                        <option value="serif">Serif</option>
                        <option value="mono">Mono</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setTextEditor((prev) => (prev ? { ...prev, bold: !prev.bold } : null))
                        }
                        className={`rounded-lg p-1 border cursor-pointer ${
                          textEditor.bold
                            ? "bg-[#2563EB] text-white border-[#2563EB]"
                            : "bg-white text-[#334155] border-[#CBD5E1]"
                        }`}
                      >
                        <Bold className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setTextEditor((prev) => (prev ? { ...prev, italic: !prev.italic } : null))
                        }
                        className={`rounded-lg p-1 border cursor-pointer ${
                          textEditor.italic
                            ? "bg-[#2563EB] text-white border-[#2563EB]"
                            : "bg-white text-[#334155] border-[#CBD5E1]"
                        }`}
                      >
                        <Italic className="h-3.5 w-3.5" />
                      </button>
                      <input
                        type="number"
                        min={5}
                        max={72}
                        step={0.5}
                        value={textEditor.fontSize}
                        onChange={(e) =>
                          setTextEditor((prev) =>
                            prev ? { ...prev, fontSize: Math.max(5, Number(e.target.value)) } : null
                          )
                        }
                        className="w-14 rounded-lg border border-[#CBD5E1] bg-white px-1.5 py-1 text-[11px]"
                        title="Font size (pt)"
                      />
                      <input
                        type="color"
                        value={textEditor.color}
                        onChange={(e) =>
                          setTextEditor((prev) => (prev ? { ...prev, color: e.target.value } : null))
                        }
                        className="h-7 w-7 rounded border border-[#CBD5E1] cursor-pointer"
                        title="Text ink color"
                      />
                      {textEditor.mode !== "new" && (
                        <input
                          type="color"
                          value={textEditor.bgColor}
                          onChange={(e) =>
                            setTextEditor((prev) =>
                              prev ? { ...prev, bgColor: e.target.value } : null
                            )
                          }
                          className="h-7 w-7 rounded border border-[#CBD5E1] cursor-pointer"
                          title="Background cover color"
                        />
                      )}
                    </div>

                    <div className="flex items-center justify-end gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setTextEditor(null)}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={confirmTextEditor}
                        className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        {textEditor.mode === "new" ? "Insert" : "Apply Edit"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
