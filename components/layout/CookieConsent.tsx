"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "ilovesmallpdf-cookie-choice-v1";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getChoice() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const choice = useSyncExternalStore(subscribe, getChoice, () => "pending");
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || choice) return null;

  const choose = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // The banner can still be dismissed for this page view.
    }
    setDismissed(true);
  };

  return (
    <section
      aria-label="Cookie choices"
      className="no-print fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-3xl rounded-2xl border border-[#CBD5E1] bg-white p-4 shadow-2xl shadow-slate-900/20 sm:inset-x-4 md:bottom-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <p className="flex-1 text-sm leading-relaxed text-[#334155]">
          We use essential browser storage for choices such as this notice and invoice
          drafts. If advertising is enabled later, Google and its partners may use cookies
          as described in our{" "}
          <Link href="/cookie-policy" className="font-semibold text-[#2563EB] underline">
            Cookie Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="min-h-12 flex-1 rounded-xl border border-[#CBD5E1] px-4 py-2 text-sm font-bold text-[#0F172A] sm:flex-none"
          >
            Reject optional
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="min-h-12 flex-1 rounded-xl bg-[#2563EB] px-4 py-2 text-sm font-bold text-white sm:flex-none"
          >
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}
