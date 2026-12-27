import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { havenstoneConfig } from "@/data/havenstone";
import { PropertyEnquiryForm } from "@/components/havenstone/PropertyEnquiryForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact — Havenstone Realty (Concept Demo)",
  description: "Submit a property enquiry or request a viewing with Havenstone Realty (concept demo).",
};

export default function HavenstoneContactPage() {
  return (
    <section className="py-16 lg:py-24 bg-haven-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-haven-gold-dark">
            Contact &amp; Enquiries
          </p>
          <h1 className="font-luxury text-4xl text-haven-charcoal">
            Begin your property search.
          </h1>
          <p className="text-sm text-haven-muted leading-relaxed">
            Contact details below are placeholders for this LumoraLabs concept demonstration.
          </p>
          <div className="space-y-3 pt-4 border-t border-haven-border text-sm">
            <a href={havenstoneConfig.phoneHref} className="flex items-center gap-2.5 text-haven-charcoal hover:text-haven-gold-dark">
              <Phone className="w-4 h-4 text-haven-gold-dark" aria-hidden="true" />
              <span>{havenstoneConfig.phone}</span>
            </a>
            <a href={`mailto:${havenstoneConfig.email}`} className="flex items-center gap-2.5 text-haven-charcoal hover:text-haven-gold-dark break-all">
              <Mail className="w-4 h-4 text-haven-gold-dark shrink-0" aria-hidden="true" />
              <span>{havenstoneConfig.email}</span>
            </a>
          </div>
          <WhatsAppButton
            message="Hello Havenstone Realty, I would like to arrange a consultation."
            label="WhatsApp Advisory"
            className="px-5 py-3 bg-haven-charcoal text-haven-ivory text-xs font-semibold uppercase tracking-[0.14em] hover:bg-haven-gold-dark"
            brandContext="Havenstone Realty (Demo)"
          />
        </div>
        <div className="lg:col-span-8 p-6 sm:p-10 bg-white border border-haven-border">
          <PropertyEnquiryForm />
        </div>
      </div>
    </section>
  );
}
