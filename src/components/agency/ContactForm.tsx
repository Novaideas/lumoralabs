"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FormStatusNotice } from "@/components/shared/FormStatusNotice";

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  budget: string;
  description: string;
}

const initialState: FormState = {
  name: "",
  businessName: "",
  email: "",
  phone: "",
  industry: "",
  service: "",
  budget: "",
  description: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [statusMode, setStatusMode] = useState<"idle" | "live-sent" | "demo-ready">("idle");

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.businessName.trim()) next.businessName = "Please enter your business name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!form.industry) next.industry = "Please select an industry.";
    if (!form.service) next.service = "Please select the primary service you need.";
    if (!form.budget) next.budget = "Please select an estimated project budget.";
    if (form.description.trim().length < 20) {
      next.description = "Please briefly describe your project (at least 20 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      if (siteConfig.formEndpoint) {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            source: "LumoraLabs Agency Contact Form",
            ...form,
          }),
        });
        if (!res.ok) {
          throw new Error("The configured form endpoint returned an error.");
        }
        setStatusMode("live-sent");
      } else {
        // Honest preview mode: no live backend configured
        await new Promise((r) => setTimeout(r, 350));
        setStatusMode("demo-ready");
      }
    } catch {
      setSubmitError(
        `We could not send your request automatically. Please email us directly at ${siteConfig.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  if (statusMode !== "idle") {
    return (
      <FormStatusNotice
        mode={statusMode}
        fallbackEmail={siteConfig.email}
        subjectLine={`New Project Enquiry — ${form.businessName}`}
        summaryLines={[
          { label: "Name", value: form.name },
          { label: "Business", value: form.businessName },
          { label: "Email", value: form.email },
          { label: "Phone", value: form.phone },
          { label: "Industry", value: form.industry },
          { label: "Service", value: form.service },
          { label: "Budget", value: form.budget },
          { label: "Project Description", value: form.description },
        ]}
        onReset={() => setStatusMode("idle")}
      />
    );
  }

  const inputBase =
    "w-full bg-white border border-lumora-border px-4 py-3 text-sm text-lumora-charcoal placeholder:text-lumora-muted/60 focus:border-lumora-orange focus:outline-none transition-colors";
  const labelBase = "block text-xs font-semibold uppercase tracking-wider text-lumora-charcoal mb-2";
  const errorBase = "mt-1.5 text-xs text-red-700 font-medium";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="ll-name" className={labelBase}>
            Full Name *
          </label>
          <input
            id="ll-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Your full name"
            className={inputBase}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className={errorBase}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="ll-business" className={labelBase}>
            Business Name *
          </label>
          <input
            id="ll-business"
            name="businessName"
            type="text"
            autoComplete="organization"
            value={form.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            placeholder="Your company or brand"
            className={inputBase}
            aria-invalid={Boolean(errors.businessName)}
          />
          {errors.businessName && <p className={errorBase}>{errors.businessName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="ll-email" className={labelBase}>
            Email Address *
          </label>
          <input
            id="ll-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@company.com"
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className={errorBase}>{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="ll-phone" className={labelBase}>
            Phone / WhatsApp Number *
          </label>
          <input
            id="ll-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+234 ..."
            className={inputBase}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className={errorBase}>{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label htmlFor="ll-industry" className={labelBase}>
            Industry *
          </label>
          <select
            id="ll-industry"
            name="industry"
            value={form.industry}
            onChange={(e) => updateField("industry", e.target.value)}
            className={inputBase}
            aria-invalid={Boolean(errors.industry)}
          >
            <option value="">Select industry</option>
            <option value="Solar & Electrical">Solar &amp; Electrical</option>
            <option value="Real Estate">Real Estate</option>
            <option value="Commercial Cleaning">Commercial Cleaning</option>
            <option value="Professional Services">Professional Services</option>
            <option value="Startup / Technology">Startup / Technology</option>
            <option value="Other">Other</option>
          </select>
          {errors.industry && <p className={errorBase}>{errors.industry}</p>}
        </div>

        <div>
          <label htmlFor="ll-service" className={labelBase}>
            Service Required *
          </label>
          <select
            id="ll-service"
            name="service"
            value={form.service}
            onChange={(e) => updateField("service", e.target.value)}
            className={inputBase}
            aria-invalid={Boolean(errors.service)}
          >
            <option value="">Select service</option>
            <option value="Business Website Development">Business Website Development</option>
            <option value="Website Redesign & Optimization">Website Redesign &amp; Optimization</option>
            <option value="Landing Pages & Lead Generation">Landing Pages &amp; Lead Generation</option>
            <option value="Business Automation & CRM Integration">Automation &amp; CRM Integration</option>
            <option value="Social Media Management">Social Media Management</option>
            <option value="Digital Marketing & Content Creation">Digital Marketing &amp; Content</option>
          </select>
          {errors.service && <p className={errorBase}>{errors.service}</p>}
        </div>

        <div>
          <label htmlFor="ll-budget" className={labelBase}>
            Project Budget *
          </label>
          <select
            id="ll-budget"
            name="budget"
            value={form.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            className={inputBase}
            aria-invalid={Boolean(errors.budget)}
          >
            <option value="">Select budget</option>
            <option value="Starter / Landing Page">Starter / Landing Page</option>
            <option value="Standard Business Website">Standard Business Website</option>
            <option value="Full Custom Platform">Full Custom Platform</option>
            <option value="Ongoing Retainer / Marketing">Ongoing Retainer</option>
            <option value="To Be Discussed">To Be Discussed</option>
          </select>
          {errors.budget && <p className={errorBase}>{errors.budget}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="ll-desc" className={labelBase}>
          Project Description *
        </label>
        <textarea
          id="ll-desc"
          name="description"
          rows={5}
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Tell us about your business, what you want to build or improve, and your ideal timeline..."
          className={inputBase}
          aria-invalid={Boolean(errors.description)}
        />
        {errors.description && <p className={errorBase}>{errors.description}</p>}
      </div>

      {submitError && (
        <p role="alert" className="text-sm text-red-700 font-medium">
          {submitError}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-lumora-muted max-w-sm">
          Submit your details and our team will get back to you.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark disabled:opacity-60 transition-colors cursor-pointer shrink-0"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Validating...</span>
            </>
          ) : (
            <>
              <span>Submit Project Brief</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
