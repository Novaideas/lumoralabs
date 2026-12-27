import type { Metadata } from "next";
import { Phone, Mail } from "lucide-react";
import { purespaceConfig } from "@/data/purespace";
import { PureSpaceQuoteForm } from "@/components/purespace/PureSpaceQuoteForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact — PureSpace Facilities (Concept Demo)",
  description: "Request a commercial cleaning or facilities quote from PureSpace (concept demo).",
};

export default function PureSpaceContactPage() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-pure-teal">
            Contact &amp; Quotes
          </p>
          <h1 className="text-4xl font-bold text-pure-navy">Request a Quote</h1>
          <p className="text-sm text-pure-slate leading-relaxed">
            Contact details below are placeholders for this LumoraLabs concept demonstration.
          </p>
          <div className="space-y-3 pt-4 border-t border-pure-border text-sm">
            <a href={purespaceConfig.phoneHref} className="flex items-center gap-2 text-pure-navy font-semibold hover:text-pure-teal">
              <Phone className="w-4 h-4 text-pure-teal" aria-hidden="true" />
              <span>{purespaceConfig.phone}</span>
            </a>
            <a href={`mailto:${purespaceConfig.email}`} className="flex items-center gap-2 text-pure-navy font-semibold hover:text-pure-teal break-all">
              <Mail className="w-4 h-4 text-pure-teal shrink-0" aria-hidden="true" />
              <span>{purespaceConfig.email}</span>
            </a>
          </div>
          <WhatsAppButton
            message="Hello PureSpace Facilities, I would like to discuss a cleaning contract."
            label="WhatsApp Enquiry"
            className="px-5 py-3 bg-pure-navy text-white text-sm font-semibold hover:bg-pure-teal"
            brandContext="PureSpace Facilities (Demo)"
          />
        </div>
        <div className="lg:col-span-8 p-6 sm:p-10 bg-pure-grey/60 border border-pure-border">
          <PureSpaceQuoteForm />
        </div>
      </div>
    </section>
  );
}
