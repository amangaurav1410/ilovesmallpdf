"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

export function Dropzone({
  accept,
  multiple = false,
  title,
  subtitle,
  buttonLabel = "Choose File",
  onFiles,
  compact = false,
}: {
  accept: string;
  multiple?: boolean;
  title: string;
  subtitle?: string;
  buttonLabel?: string;
  onFiles: (files: File[]) => void;
  compact?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    onFiles(Array.from(fileList));
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        setDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      className={`group flex flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all cursor-pointer text-center ${
        compact ? "px-4 py-6" : "px-6 py-12 sm:py-16"
      } ${
        dragging
          ? "border-[#2563EB] bg-[#EFF6FF]"
          : "border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#2563EB]/60 hover:bg-[#EFF6FF]/40"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div
        className={`flex items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB] transition-transform group-hover:scale-105 ${
          compact ? "h-11 w-11 mb-2.5" : "h-14 w-14 mb-4"
        }`}
      >
        <UploadCloud className={compact ? "h-5 w-5" : "h-7 w-7"} aria-hidden="true" />
      </div>
      <p className={`font-semibold text-[#0F172A] ${compact ? "text-sm" : "text-base sm:text-lg"}`}>
        {title}
      </p>
      {subtitle && (
        <p className="mt-1 text-xs sm:text-sm text-[#64748B] max-w-md">{subtitle}</p>
      )}
      <span className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 group-hover:bg-[#1D4ED8] transition-colors">
        {buttonLabel}
      </span>
      <p className="mt-2.5 text-[11px] font-medium text-[#059669]">
        Processed locally in your browser — zero server uploads
      </p>
    </div>
  );
}

