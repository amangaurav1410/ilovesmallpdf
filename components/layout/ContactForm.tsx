"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site-config";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Feedback");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `[iLoveSmallPDF] ${subject} — ${name}`
    )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;
    window.location.href = mailto;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-6 text-center space-y-3">
        <CheckCircle2 className="h-8 w-8 text-[#10B981] mx-auto" />
        <h3 className="text-lg font-semibold text-[#0F172A]">Email client opened</h3>
        <p className="text-sm text-[#475569]">
          Because iLoveSmallPDF runs with no file-processing backend, your message opens directly in
          your email app addressed to <strong>{CONTACT_EMAIL}</strong>.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1">Your Name</label>
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Sharma"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#0F172A] mb-1">Email Address</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1">Topic</label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        >
          <option>General Feedback</option>
          <option>Bug Report</option>
          <option>Feature Request</option>
          <option>Advertising / Partnership</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1">Message</label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 resize-y"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
      >
        <Mail className="h-4 w-4" />
        Compose Email
      </button>
    </form>
  );
}

