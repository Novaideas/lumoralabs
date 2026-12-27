"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { purespaceConfig } from "@/data/purespace";
import { FormStatusNotice } from "@/components/shared/FormStatusNotice";

export function PureSpaceQuoteForm() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Commercial Office Cleaning");
  const [frequency, setFrequency] = useState("Daily / Contract");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<"idle" | "live-sent" | "demo-ready">("idle");

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      next.phone = "Please enter a valid phone number.";
    }
    if (details.trim().length < 15) {
      next.details = "Please share brief details about your space (15+ characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (siteConfig.formEndpoint) {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            source: "PureSpace Facilities Demo Quote Form",
            name,
            organization,
            email,
            phone,
            service,
            frequency,
            details,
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
        fallbackEmail={purespaceConfig.email}
        subjectLine={`Cleaning Quote Request — ${service}`}
        accentClass="text-pure-teal"
        summaryLines={[
          { label: "Name", value: name },
          { label: "Organization", value: organization || "Residential / Individual" },
          { label: "Email", value: email },
          { label: "Phone", value: phone },
          { label: "Service", value: service },
          { label: "Frequency", value: frequency },
          { label: "Site Details", value: details },
        ]}
        onReset={() => setMode("idle")}
      />
    );
  }

  const inputCls =
    "w-full bg-white border border-pure-border px-4 py-3 text-sm text-pure-navy focus:border-pure-teal focus:outline-none";
  const labelCls = "block text-xs font-semibold uppercase tracking-wider text-pure-navy mb-1.5";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <span className={labelCls}>Select Service Line</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            "Residential Cleaning",
            "Commercial Office Cleaning",
            "Industrial Cleaning",
            "Facilities Management",
          ].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setService(option)}
              className={`px-3 py-2.5 text-xs font-semibold border transition-colors cursor-pointer text-left ${
                service === option
                  ? "bg-pure-navy text-white border-pure-navy"
                  : "bg-white text-pure-navy border-pure-border hover:border-pure-teal"
              }`}
            >
              {option.replace(" Cleaning", "")}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="ps-name" className={labelCls}>Full Name *</label>
          <input id="ps-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Your full name" />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="ps-org" className={labelCls}>Company / Estate</label>
          <input id="ps-org" type="text" value={organization} onChange={(e) => setOrganization(e.target.value)} className={inputCls} placeholder="Optional for residential" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="ps-email" className={labelCls}>Email *</label>
          <input id="ps-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="name@company.com" />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="ps-phone" className={labelCls}>Phone *</label>
          <input id="ps-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} placeholder="+234 ..." />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="ps-freq" className={labelCls}>Frequency</label>
          <select id="ps-freq" value={frequency} onChange={(e) => setFrequency(e.target.value)} className={inputCls}>
            <option>One-Off Deep Clean</option>
            <option>Weekly / Bi-Weekly</option>
            <option>Daily / Contract</option>
            <option>Full Facilities Retainer</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="ps-details" className={labelCls}>Facility &amp; Scope Details *</label>
        <textarea id="ps-details" rows={4} value={details} onChange={(e) => setDetails(e.target.value)} className={inputCls} placeholder="Approximate size, location, preferred cleaning hours, or special requirements..." />
        {errors.details && <p className="mt-1 text-xs text-red-700">{errors.details}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-pure-teal text-white text-sm font-semibold hover:bg-pure-teal-dark transition-colors cursor-pointer disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Validating...</span>
          </>
        ) : (
          <>
            <span>Request Service Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
