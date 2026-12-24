export type AdFormat = "horizontal" | "rectangle" | "sidebar";

export interface AdSlotConfig {
  clientId: string;
  enabled: boolean;
  slots: Record<AdFormat, { slotId: string; minHeightClass: string; label: string }>;
}

const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ?? "";
const hasRealClientId = /^ca-pub-\d{10,}$/.test(clientId);

function slotId(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  return /^\d{6,}$/.test(trimmed) ? trimmed : "";
}

export const ADS_CONFIG: AdSlotConfig = {
  clientId: hasRealClientId ? clientId : "",
  // Ads stay completely hidden until AdSense approval, a real publisher ID,
  // real slot IDs, and an explicit opt-in flag are all configured.
  enabled: process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true" && hasRealClientId,
  slots: {
    horizontal: {
      slotId: slotId(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL),
      minHeightClass: "min-h-[90px] sm:min-h-[100px]",
      label: "Advertisement",
    },
    rectangle: {
      slotId: slotId(process.env.NEXT_PUBLIC_ADSENSE_SLOT_RECTANGLE),
      minHeightClass: "min-h-[250px]",
      label: "Advertisement",
    },
    sidebar: {
      slotId: slotId(process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR),
      minHeightClass: "min-h-[250px] lg:min-h-[600px]",
      label: "Advertisement",
    },
  },
};
