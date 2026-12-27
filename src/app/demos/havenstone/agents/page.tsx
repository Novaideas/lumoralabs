import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { havenstoneAgents } from "@/data/havenstone";

export const metadata: Metadata = {
  title: "Advisors — Havenstone Realty (Concept Demo)",
  description: "Sample real estate advisor profiles for Havenstone Realty concept demonstration.",
};

export default function HavenstoneAgentsPage() {
  return (
    <>
      <section className="bg-haven-charcoal text-haven-ivory py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-haven-gold mb-3">
            Advisory Team · Sample Profiles
          </p>
          <h1 className="font-luxury text-4xl sm:text-5xl mb-3">Meet Our Advisors</h1>
          <p className="text-sm text-haven-ivory/70 max-w-2xl">
            Illustrative advisor profiles demonstrating direct contact pathways and
            neighborhood specialization.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-haven-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {havenstoneAgents.map((agent) => (
            <article key={agent.id} className="p-8 bg-white border border-haven-border flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-haven-stone border border-haven-gold/50 flex items-center justify-center font-luxury text-xl text-haven-charcoal mb-6">
                  {agent.initials}
                </div>
                <h2 className="font-luxury text-2xl text-haven-charcoal mb-1">{agent.name}</h2>
                <p className="text-xs text-haven-muted mb-2">{agent.title}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-haven-gold-dark mb-4">
                  {agent.focus}
                </p>
                <p className="text-sm text-haven-muted leading-relaxed mb-6">{agent.bio}</p>
              </div>
              <div className="pt-5 border-t border-haven-border space-y-2 text-xs">
                <a href={`tel:${agent.phone}`} className="flex items-center gap-2 text-haven-charcoal hover:text-haven-gold-dark">
                  <Phone className="w-3.5 h-3.5 text-haven-gold-dark" aria-hidden="true" />
                  <span>{agent.phone} (Sample)</span>
                </a>
                <a href={`mailto:${agent.email}`} className="flex items-center gap-2 text-haven-charcoal hover:text-haven-gold-dark break-all">
                  <Mail className="w-3.5 h-3.5 text-haven-gold-dark shrink-0" aria-hidden="true" />
                  <span>{agent.email}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
