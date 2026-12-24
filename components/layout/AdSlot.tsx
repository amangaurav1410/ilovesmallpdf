"use client";

import Script from "next/script";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { ADS_CONFIG, type AdFormat } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdSlot({
  format,
  className = "",
}: {
  format: AdFormat;
  className?: string;
}) {
  const pushedRef = useRef(false);
  const consentAccepted = useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      return () => window.removeEventListener("storage", callback);
    },
    () => {
      try {
        return window.localStorage.getItem("ilovesmallpdf-cookie-choice-v1") === "accepted";
      } catch {
        return false;
      }
    },
    () => false
  );
  const slotMeta = ADS_CONFIG.slots[format];
  const canRender = ADS_CONFIG.enabled && Boolean(slotMeta.slotId) && consentAccepted;

  useEffect(() => {
    if (!canRender || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ad blockers and delayed script loading should never break a tool.
    }
  }, [canRender]);

  if (!canRender) return null;

  return (
    <div
      className={`no-print flex w-full items-center justify-center overflow-hidden ${slotMeta.minHeightClass} ${className}`}
      aria-label="Advertisement"
    >
      <Script
        id="google-adsense"
        async
        strategy="afterInteractive"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CONFIG.clientId}`}
        crossOrigin="anonymous"
      />
      <ins
        className="adsbygoogle block w-full text-center"
        data-ad-client={ADS_CONFIG.clientId}
        data-ad-slot={slotMeta.slotId}
        data-ad-format={format === "sidebar" ? "vertical" : "auto"}
        data-full-width-responsive="true"
      />
    </div>
  );
}
