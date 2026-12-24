import {
  FilePenLine,
  Layers,
  ImageUp,
  QrCode,
  Wand2,
  Minimize2,
  ReceiptText,
  Clapperboard,
} from "lucide-react";
import type { ToolIconKey } from "@/lib/tools";

export function ToolIcon({
  icon,
  className = "w-5 h-5",
}: {
  icon: ToolIconKey;
  className?: string;
}) {
  switch (icon) {
    case "file-pen":
      return <FilePenLine className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "image-up":
      return <ImageUp className={className} aria-hidden="true" />;
    case "qr-code":
      return <QrCode className={className} aria-hidden="true" />;
    case "wand":
      return <Wand2 className={className} aria-hidden="true" />;
    case "minimize":
      return <Minimize2 className={className} aria-hidden="true" />;
    case "receipt":
      return <ReceiptText className={className} aria-hidden="true" />;
    case "video":
      return <Clapperboard className={className} aria-hidden="true" />;
  }
}
