import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { purespaceIndustries } from "@/data/purespace";

export const metadata: Metadata = {
  title: "Industries Served — PureSpace Facilities (Concept Demo)",
  description: "Commercial sectors served by PureSpace Facilities concept demonstration.",
};

export default function PureSpaceIndustriesPage() {
  return (
    <>
      <section className="bg-pure-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300 mb-3">
            Sectors We Support
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Industries Served
          </h1>
          <p className="text-base text-white/75 max-w-2xl">
            Every environment carries different hygiene expectations, surface types, and
            scheduling constraints.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {purespaceIndustries.map((ind, idx) => (
            <div key={ind.name} className="p-7 bg-pure-grey/60 border border-pure-border">
              <span className="text-xs font-bold text-pure-teal block mb-3">0{idx + 1}</span>
              <h2 className="text-lg font-bold text-pure-navy mb-2.5">{ind.name}</h2>
              <p className="text-sm text-pure-slate leading-relaxed">{ind.detail}</p>
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-pure-teal text-white text-sm font-semibold hover:bg-pure-teal-dark transition-colors"
          >
            <span>Request a Site Walkthrough</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
