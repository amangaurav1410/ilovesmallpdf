/**
 * Central site configuration.
 *
 * Google Analytics 4 and Search Console were set up under
 * ilovesmallpdfs@gmail.com on 25 December 2026:
 *   GA4 property "ilovesmallpdf.in" (Asia/Kolkata, INR),
 *   web stream https://ilovesmallpdf.in, Stream ID 16621675392.
 *   Search Console URL-prefix property https://ilovesmallpdf.in/
 *   (HTML-tag verification; verify ownership after this deploys).
 *
 * These public IDs are defaults so deployment needs no extra step;
 * environment variables can override them:
 *   NEXT_PUBLIC_GA_MEASUREMENT_ID
 *   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
 * Analytics still loads only after the visitor accepts optional cookies.
 */
export const CONTACT_EMAIL = "ilovesmallpdfs@gmail.com";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-1G8DJBBE2T";

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  "B7A4btwGACTfiUA6oM_z_93dR-qsKX4gvcEbge8RosA";

/** localStorage key + same-tab event shared by CookieConsent and analytics. */
export const COOKIE_CHOICE_KEY = "ilovesmallpdf-cookie-choice-v1";
export const COOKIE_CHOICE_EVENT = "ilovesmallpdf:cookie-choice";

export type CookieChoice = "accepted" | "rejected";

export function getCookieChoice(): CookieChoice | null {
  try {
    const value = window.localStorage.getItem(COOKIE_CHOICE_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}
