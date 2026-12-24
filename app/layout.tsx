import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { GOOGLE_SITE_VERIFICATION } from "@/lib/site-config";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2563EB",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "iLoveSmallPDF — Free Browser-Based PDF, Image & Invoice Tools",
    template: "%s",
  },
  description:
    "Edit, merge, split, and compress PDFs, convert images, remove backgrounds with browser AI, generate static QR codes, resize exam photos, and create GST invoices — privacy-focused in your browser.",
  applicationName: SITE_NAME,
  category: "Utilities",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "iLoveSmallPDF — Free Browser-Based PDF, Image & Invoice Tools",
    description:
      "All your PDF, image, QR, AI background removal, exam photo, and invoice tools running directly in your browser. Files processed in your browser, no login, no watermarks.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "iLoveSmallPDF — Free Browser-Based Online Tools",
    description:
      "Process PDFs, images, QR codes, and GST invoices directly in your browser — no login, no watermarks.",
    images: [OG_IMAGE.url],
  },
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A] font-sans">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <MobileBottomNav />
        <CookieConsent />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
