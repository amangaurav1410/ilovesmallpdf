import type { Metadata } from "next";

export const SITE_URL = "https://ilovesmallpdf.in";
export const SITE_NAME = "iLoveSmallPDF";
export const SITE_TAGLINE = "Free Browser-Based PDF, Image & Invoice Tools";
export const SITE_LOCALE = "en_IN";
/** Canonical one-sentence definition of the service, reused in visible copy,
 * metadata, structured data, and llms.txt so search/AI systems get one
 * consistent entity description. */
export const SITE_DEFINITION =
  "iLoveSmallPDF is a free online PDF and file tools website at ilovesmallpdf.in that lets you merge, compress, edit, split, rotate, sign and convert PDFs, compress videos and images, resize exam photos and signatures to exact KB limits, remove image backgrounds, generate QR codes and create GST invoices — directly in your browser, without uploading your files or creating an account.";
export const SITE_ALTERNATE_NAMES = ["ilovesmallpdf.in", "ilovesmallpdf"];
export const SITE_GITHUB_URL = "https://github.com/amangaurav1410/ilovesmallpdf";
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "iLoveSmallPDF — Free Browser-Based PDF, Video, Image & Invoice Tools",
};

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Open Graph type; use "article" for guides. */
  type?: "website" | "article";
  category?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

/**
 * Append the brand suffix when the title doesn't already carry it and the
 * result stays within a sensible SERP length. Long descriptive titles
 * (e.g. guides) are left as-is; Google typically appends the site name.
 */
export function withBrandSuffix(title: string): string {
  if (title.includes(SITE_NAME)) return title;
  const suffixed = `${title} | ${SITE_NAME}`;
  return suffixed.length <= 70 ? suffixed : title;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  category = "Utilities",
  publishedTime,
  modifiedTime,
  authors,
}: PageMetaInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
  const fullTitle = withBrandSuffix(title);

  return {
    title: fullTitle,
    description,
    keywords,
    category,
    authors: authors?.map((name) => ({ name })),
    alternates: {
      canonical: canonicalUrl,
      languages: { "en-IN": canonicalUrl },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type,
      images: [OG_IMAGE],
      ...(type === "article"
        ? { publishedTime, modifiedTime, authors }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
