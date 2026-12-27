"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { havenstoneConfig } from "@/data/havenstone";
import { FormStatusNotice } from "@/components/shared/FormStatusNotice";

export function PropertyEnquiryForm({ propertyTitle }: { propertyTitle?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    propertyTitle
      ? `I would like to schedule a private viewing or request more details for ${propertyTitle}.`
      : ""
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<"idle" | "live-sent" | "demo-ready">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, "").length < 7) {
      setError("Please enter your name, a valid email address, and phone number.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      if (siteConfig.formEndpoint) {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            source: "Havenstone Realty Demo Enquiry",
            propertyTitle,
            name,
            email,
            phone,
            message,
          }),
        });
        if (!res.ok) throw new Error();
        setMode("live-sent");
      } else {
        await new Promise((r) => setTimeout(r, 300));
        setMode("demo-ready");
      }
    } catch {
      setMode("demo-ready");
    } finally {
      setSubmitting(false);
    }
  };

  if (mode !== "idle") {
    return (
      <FormStatusNotice
        mode={mode}
        fallbackEmail={havenstoneConfig.email}
        subjectLine={`Property Enquiry — ${propertyTitle ?? "General"}`}
        accentClass="text-haven-gold-dark"
        summaryLines={[
          { label: "Property", value: propertyTitle ?? "General Enquiry" },
          { label: "Name", value: name },
          { label: "Email", value: email },
          { label: "Phone", value: phone },
          { label: "Message", value: message },
        ]}
        onReset={() => setMode("idle")}
      />
    );
  }

  const inputCls =
    "w-full bg-white border border-haven-border px-3.5 py-2.5 text-sm text-haven-charcoal focus:border-haven-gold focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="hs-name" className="block text-[11px] font-semibold uppercase tracking-wider text-haven-charcoal mb-1.5">
          Full Name *
        </label>
        <input id="hs-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Your full name" />
      </div>
      <div>
        <label htmlFor="hs-email" className="block text-[11px] font-semibold uppercase tracking-wider text-haven-charcoal mb-1.5">
          Email *
        </label>
        <input id="hs-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="name@example.com" />
      </div>
      <div>
        <label htmlFor="hs-phone" className="block text-[11px] font-semibold uppercase tracking-wider text-haven-charcoal mb-1.5">
          Phone *
        </label>
        <input id="hs-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} placeholder="+234 ..." />
      </div>
      <div>
        <label htmlFor="hs-msg" className="block text-[11px] font-semibold uppercase tracking-wider text-haven-charcoal mb-1.5">
          Message
        </label>
        <textarea id="hs-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={inputCls} />
      </div>

      {error && <p className="text-xs text-red-700 font-medium">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-haven-charcoal text-haven-ivory text-xs font-semibold uppercase tracking-[0.14em] hover:bg-haven-gold-dark transition-colors cursor-pointer disabled:opacity-60"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
        <span>{propertyTitle ? "Request Private Viewing" : "Send Enquiry"}</span>
      </button>
    </form>
  );
}
