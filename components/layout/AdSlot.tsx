"use client";

import { useEffect, useRef } from "react";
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
  const slotMeta = ADS_CONFIG.slots[format];

  useEffect(() => {
    if (!ADS_CONFIG.enabled || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ignore ad blocker or initialization errors safely
    }
  }, []);

  if (ADS_CONFIG.enabled) {
    return (
      <div
        className={`no-print w-full overflow-hidden flex items-center justify-center ${slotMeta.minHeightClass} ${className}`}
        aria-label="Advertisement"
      >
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

  if (!ADS_CONFIG.showPlaceholderInDev) {
    return null;
  }

  return (
    <div
      className={`no-print w-full rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F1F5F9]/70 px-4 py-3 flex flex-col items-center justify-center text-center select-none ${slotMeta.minHeightClass} ${className}`}
      data-ad-format={format}
      aria-label="Advertisement placeholder"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
        Advertisement
      </span>
      <span className="mt-1 text-xs text-[#64748B]">{slotMeta.label}</span>
    </div>
  );
}

