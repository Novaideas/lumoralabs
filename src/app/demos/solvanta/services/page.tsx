import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  Sun,
  BatteryCharging,
  Building2,
  Zap,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { solvantaServices } from "@/data/solvanta";

export const metadata: Metadata = {
  title: "Services — Solvanta Energy (Concept Demo)",
  description: "Residential solar, commercial rooftop arrays, lithium storage, and electrical services.",
};

const iconMap = { Sun, BatteryCharging, Building2, Zap, ShieldCheck, Wrench };

export default function SolvantaServicesPage() {
  return (
    <>
      <section className="bg-solvanta-navy text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-solvanta-lime mb-3">
            Services &amp; Capabilities
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
            Complete solar and electrical solutions.
          </h1>
          <p className="text-base text-white/75 leading-relaxed">
            Every system is designed around verified load consumption, proper electrical
            protection, and clean long-term serviceability.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {solvantaServices.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <article key={service.id} className="p-8 bg-solvanta-surface border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-11 h-11 bg-solvanta-navy text-solvanta-lime flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-white border border-slate-200 text-solvanta-navy">
                      {service.category}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-solvanta-navy mb-3">{service.title}</h2>
                  <p className="text-sm text-solvanta-slate leading-relaxed mb-6">
                    {service.summary}
                  </p>
                  <ul className="space-y-2.5 mb-7">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-solvanta-navy">
                        <Check className="w-4 h-4 text-solvanta-lime-dark shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-solvanta-navy hover:text-solvanta-lime-dark w-fit"
                >
                  <span>Request a quote for this service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
