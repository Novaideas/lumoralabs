import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight, Home, Building2, Factory, ClipboardCheck } from "lucide-react";
import { purespaceServices } from "@/data/purespace";

export const metadata: Metadata = {
  title: "Services — PureSpace Facilities (Concept Demo)",
  description: "Residential, commercial office, industrial cleaning, and facilities management.",
};

const iconMap = { Home, Building2, Factory, ClipboardCheck };

export default function PureSpaceServicesPage() {
  return (
    <>
      <section className="bg-pure-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300 mb-3">
            Our Services
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Cleaning &amp; Facilities Management
          </h1>
          <p className="text-base text-white/75 max-w-2xl">
            Four clearly structured service lines designed for homes, corporate offices,
            warehouses, and multi-tenant estates.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {purespaceServices.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <article key={service.id} className="p-8 bg-pure-grey/60 border border-pure-border flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-11 h-11 bg-pure-navy text-teal-300 flex items-center justify-center rounded-sm">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h2 className="text-2xl font-bold text-pure-navy">{service.title}</h2>
                  </div>
                  <p className="text-sm text-pure-slate leading-relaxed mb-6">
                    {service.summary}
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-pure-navy">
                        <Check className="w-4 h-4 text-pure-teal shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-pure-teal hover:text-pure-navy w-fit"
                >
                  <span>Request quote</span>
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
