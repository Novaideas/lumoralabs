"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { solvantaConfig } from "@/data/solvanta";
import { FormStatusNotice } from "@/components/shared/FormStatusNotice";

interface QuoteFormState {
  name: string;
  email: string;
  phone: string;
  location: string;
  propertyType: string;
  service: string;
  description: string;
}

const initial: QuoteFormState = {
  name: "",
  email: "",
  phone: "",
  location: "",
  propertyType: "",
  service: "",
  description: "",
};

export function SolvantaQuoteForm() {
  const [form, setForm] = useState<QuoteFormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMode, setStatusMode] = useState<"idle" | "live-sent" | "demo-ready">("idle");

  const validate = () => {
    const next: Partial<Record<keyof QuoteFormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!form.location.trim()) next.location = "Please enter the installation city or area.";
    if (!form.propertyType) next.propertyType = "Please select a property type.";
    if (!form.service) next.service = "Please select the service required.";
    if (form.description.trim().length < 15) {
      next.description = "Please provide a brief project description (15+ characters).";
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
          body: JSON.stringify({ source: "Solvanta Energy Demo Quote Form", ...form }),
        });
        if (!res.ok) throw new Error();
        setStatusMode("live-sent");
      } else {
        await new Promise((r) => setTimeout(r, 300));
        setStatusMode("demo-ready");
      }
    } catch {
      setStatusMode("demo-ready");
    } finally {
      setSubmitting(false);
    }
  };

  const update = (k: keyof QuoteFormState, v: string) => {
    setForm((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  if (statusMode !== "idle") {
    return (
      <FormStatusNotice
        mode={statusMode}
        fallbackEmail={solvantaConfig.email}
        subjectLine={`Solar Quote Request — ${form.propertyType} (${form.location})`}
        accentClass="text-solvanta-lime-dark"
        summaryLines={[
          { label: "Name", value: form.name },
          { label: "Email", value: form.email },
          { label: "Phone", value: form.phone },
          { label: "Location", value: form.location },
          { label: "Property Type", value: form.propertyType },
          { label: "Required Service", value: form.service },
          { label: "Project Scope", value: form.description },
        ]}
        onReset={() => setStatusMode("idle")}
      />
    );
  }

  const inputCls =
    "w-full bg-white border border-slate-300 px-4 py-3 text-sm text-solvanta-navy placeholder:text-slate-400 focus:border-solvanta-navy focus:outline-none";
  const labelCls = "block text-xs font-bold uppercase tracking-wider text-solvanta-navy mb-2";
  const errCls = "mt-1 text-xs text-red-700 font-medium";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="sv-name" className={labelCls}>Full Name *</label>
          <input
            id="sv-name"
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your full name"
            className={inputCls}
          />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="sv-email" className={labelCls}>Email Address *</label>
          <input
            id="sv-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="name@example.com"
            className={inputCls}
          />
          {errors.email && <p className={errCls}>{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="sv-phone" className={labelCls}>Phone Number *</label>
          <input
            id="sv-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+234 ..."
            className={inputCls}
          />
          {errors.phone && <p className={errCls}>{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="sv-location" className={labelCls}>Site Location *</label>
          <input
            id="sv-location"
            type="text"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="City / Estate / District"
            className={inputCls}
          />
          {errors.location && <p className={errCls}>{errors.location}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="sv-type" className={labelCls}>Property Type *</label>
          <select
            id="sv-type"
            value={form.propertyType}
            onChange={(e) => update("propertyType", e.target.value)}
            className={inputCls}
          >
            <option value="">Select property type</option>
            <option value="Residential Home">Residential Home</option>
            <option value="Estate / Apartment Block">Estate / Apartment Block</option>
            <option value="Commercial Office / Retail">Commercial Office / Retail</option>
            <option value="Industrial / Warehouse">Industrial / Warehouse</option>
            <option value="Clinic / School / Institution">Clinic / School / Institution</option>
          </select>
          {errors.propertyType && <p className={errCls}>{errors.propertyType}</p>}
        </div>
        <div>
          <label htmlFor="sv-service" className={labelCls}>Required Service *</label>
          <select
            id="sv-service"
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            className={inputCls}
          >
            <option value="">Select service</option>
            <option value="Residential Hybrid Solar">Residential Hybrid Solar</option>
            <option value="Lithium Battery / Inverter Upgrade">Lithium Battery / Inverter Upgrade</option>
            <option value="Commercial Rooftop Solar">Commercial Rooftop Solar</option>
            <option value="Electrical Installation & Distribution">Electrical Installation &amp; Distribution</option>
            <option value="Energy Audit & System Sizing">Energy Audit &amp; System Sizing</option>
            <option value="Preventive Maintenance">Preventive Maintenance</option>
          </select>
          {errors.service && <p className={errCls}>{errors.service}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="sv-desc" className={labelCls}>Project Description *</label>
        <textarea
          id="sv-desc"
          rows={4}
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Tell us about key appliances, backup hours needed, or roof/site details..."
          className={inputCls}
        />
        {errors.description && <p className={errCls}>{errors.description}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-solvanta-lime text-solvanta-navy text-sm font-bold hover:bg-solvanta-lime-dark transition-colors cursor-pointer disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Validating...</span>
          </>
        ) : (
          <>
            <span>Request Technical Quotation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
