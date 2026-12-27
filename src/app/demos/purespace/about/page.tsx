import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About — PureSpace Facilities (Concept Demo)",
  description: "About PureSpace Facilities, a conceptual corporate cleaning website by LumoraLabs.",
};

export default function PureSpaceAboutPage() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-pure-teal">
            About PureSpace Facilities
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-pure-navy leading-[1.08]">
            Cleanliness treated as an operational standard.
          </h1>
          <p className="text-sm sm:text-base text-pure-slate leading-relaxed">
            PureSpace Facilities is positioned as a corporate-ready cleaning and facilities
            management partner serving offices, residential estates, clinics, and industrial
            operations with predictable quality and accountable supervision.
          </p>
          <p className="text-xs text-pure-teal font-semibold">
            Concept demonstration created by LumoraLabs.
          </p>
          <div className="pt-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-pure-navy text-white text-sm font-semibold hover:bg-pure-teal transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-pure-border">
            <Image
              src="/images/purespace/hero-lobby.jpg"
              alt="Spotless corporate lobby with reflective marble floors"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
