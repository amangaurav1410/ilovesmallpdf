export type AdFormat = "horizontal" | "rectangle" | "sidebar";

export interface AdSlotConfig {
  /** Replace with your real AdSense publisher ID (e.g. "ca-pub-1234567890123456") */
  clientId: string;
  /** Flip to true once AdSense is approved and live slot IDs are configured */
  enabled: boolean;
  /** Show subtle muted placeholders in dev mode to verify layout stability (CLS) */
  showPlaceholderInDev: boolean;
  slots: Record<AdFormat, { slotId: string; minHeightClass: string; label: string }>;
}

export const ADS_CONFIG: AdSlotConfig = {
  clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-XXXXXXXXXXXXXXXX",
  enabled: Boolean(
    process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true" &&
      process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
  ),
  showPlaceholderInDev: true,
  slots: {
    horizontal: {
      slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL || "0000000001",
      minHeightClass: "min-h-[90px] sm:min-h-[100px]",
      label: "Horizontal Display Ad (728×90 / Responsive)",
    },
    rectangle: {
      slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_RECTANGLE || "0000000002",
      minHeightClass: "min-h-[250px]",
      label: "In-Content Rectangle Ad (336×280 / Responsive)",
    },
    sidebar: {
      slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "0000000003",
      minHeightClass: "min-h-[250px] lg:min-h-[600px]",
      label: "Sidebar Skyscraper Ad (300×600 / Responsive)",
    },
  },
};

