"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  COOKIE_CHOICE_EVENT,
  GA_MEASUREMENT_ID,
  getCookieChoice,
  type CookieChoice,
} from "@/lib/site-config";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function loadGtag(measurementId: string) {
  if (document.querySelector(`script[data-ga-id="${measurementId}"]`)) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag =
    window.gtag ??
    // gtag.js only processes `arguments` objects pushed to dataLayer;
    // plain arrays are silently ignored (no config, no collect hits),
    // so this must match Google's official snippet exactly.
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  // Consent Mode: analytics storage is granted only because the visitor
  // accepted optional cookies; ad storage stays denied (no ads configured).
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { send_page_view: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.dataset.gaId = measurementId;
  document.head.appendChild(script);
}

/**
 * Consent-gated Google Analytics 4.
 * Renders nothing and loads no Google script until a Measurement ID is
 * configured AND the visitor has accepted optional cookies.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const loadedRef = useRef(false);
  const lastPathRef = useRef<string | null>(null);

  useEffect(() => {
    const measurementId = GA_MEASUREMENT_ID;
    if (!measurementId) return;

    const applyChoice = (choice: CookieChoice | null) => {
      if (choice === "accepted") {
        window[`ga-disable-${measurementId}`] = false;
        loadGtag(measurementId);
        const wasLoaded = loadedRef.current;
        loadedRef.current = true;
        if (!wasLoaded) {
          lastPathRef.current = window.location.pathname;
          window.gtag?.("event", "page_view", {
            page_path: window.location.pathname,
            page_location: window.location.href,
            page_title: document.title,
          });
        }
      } else if (choice === "rejected" && loadedRef.current) {
        window[`ga-disable-${measurementId}`] = true;
        window.gtag?.("consent", "update", { analytics_storage: "denied" });
        loadedRef.current = false;
      }
    };

    applyChoice(getCookieChoice());
    const onChoice = (event: Event) => {
      applyChoice((event as CustomEvent<CookieChoice>).detail ?? getCookieChoice());
    };
    const onStorage = () => applyChoice(getCookieChoice());
    window.addEventListener(COOKIE_CHOICE_EVENT, onChoice);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(COOKIE_CHOICE_EVENT, onChoice);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !loadedRef.current || !pathname) return;
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    window.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}
