import type { Metadata } from "next";
import { Phone, Mail } from "lucide-react";
import { solvantaConfig } from "@/data/solvanta";
import { SolvantaQuoteForm } from "@/components/solvanta/SolvantaQuoteForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact & Quote — Solvanta Energy (Concept Demo)",
  description: "Request a solar or electrical quotation from Solvanta Energy (concept demo).",
};

export default function SolvantaContactPage() {
  return (
    <>
      <section className="bg-solvanta-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-solvanta-lime mb-3">
            Contact &amp; Quotation
          </p>
          <h1 className="text-4xl font-bold tracking-tight mb-3">Request a Solar Quote</h1>
          <p className="text-base text-white/75 max-w-2xl">
            Share your location, property type, and energy goals. All contact details below
            are placeholders for this concept demonstration.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-solvanta-surface border border-slate-200 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-solvanta-navy">
                Direct Contact (Placeholder)
              </h2>
              <a
                href={solvantaConfig.phoneHref}
                className="flex items-center gap-2.5 text-sm font-semibold text-solvanta-navy hover:text-solvanta-lime-dark"
              >
                <Phone className="w-4 h-4 text-solvanta-lime-dark" aria-hidden="true" />
                <span>{solvantaConfig.phone}</span>
              </a>
              <a
                href={`mailto:${solvantaConfig.email}`}
                className="flex items-center gap-2.5 text-sm font-semibold text-solvanta-navy hover:text-solvanta-lime-dark break-all"
              >
                <Mail className="w-4 h-4 text-solvanta-lime-dark shrink-0" aria-hidden="true" />
                <span>{solvantaConfig.email}</span>
              </a>
              <div className="pt-2">
                <WhatsAppButton
                  message="Hello Solvanta Energy, I would like to discuss a solar or electrical project."
                  label="WhatsApp Enquiry"
                  className="w-full px-5 py-3 bg-solvanta-navy text-white text-sm font-semibold hover:bg-solvanta-navy-light"
                  brandContext="Solvanta Energy (Demo)"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 p-6 sm:p-10 bg-solvanta-surface border border-slate-200">
            <SolvantaQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
