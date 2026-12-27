"use client";

import { useState } from "react";
import { MessageCircle, Info, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  className?: string;
  customNumber?: string;
  brandContext?: string;
}

/**
 * Honest WhatsApp integration button.
 * When NEXT_PUBLIC_WHATSAPP_NUMBER is configured, it opens wa.me directly.
 * Until supplied, it displays an informative note rather than linking to a fake number.
 */
export function WhatsAppButton({
  message,
  label = "Chat on WhatsApp",
  className = "",
  customNumber,
  brandContext = "LumoraLabs",
}: WhatsAppButtonProps) {
  const [showNotice, setShowNotice] = useState(false);
  const href = buildWhatsAppUrl(message, customNumber);

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 transition-colors ${className}`}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        className={`inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${className}`}
        aria-expanded={showNotice}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {showNotice && (
        <div
          role="status"
          className="mt-2.5 p-3.5 text-left text-xs leading-relaxed bg-[#141414] text-[#f8f5f0] border border-white/15 max-w-sm shadow-lg"
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#f9570e]">
              <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              WhatsApp Number Placeholder
            </span>
            <button
              type="button"
              onClick={() => setShowNotice(false)}
              className="text-white/60 hover:text-white cursor-pointer"
              aria-label="Dismiss WhatsApp notice"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-[#f8f5f0]/80">
            No live WhatsApp number is configured for {brandContext} yet. Set{" "}
            <code className="px-1 py-0.5 bg-white/10 text-white rounded text-[11px]">
              NEXT_PUBLIC_WHATSAPP_NUMBER
            </code>{" "}
            in your environment (or update{" "}
            <code className="px-1 py-0.5 bg-white/10 text-white rounded text-[11px]">
              src/config/site.ts
            </code>
            ) to enable direct messaging.
          </p>
        </div>
      )}
    </div>
  );
}
