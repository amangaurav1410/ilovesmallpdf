import { ShieldCheck } from "lucide-react";

export function PrivacyBadge({
  text = "100% Private — Files stay in your browser",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#047857] ${className}`}
    >
      <ShieldCheck className="w-4 h-4 shrink-0 text-[#10B981]" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

