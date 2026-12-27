import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About — Havenstone Realty (Concept Demo)",
  description: "About Havenstone Realty, a conceptual real estate platform designed by LumoraLabs.",
};

export default function HavenstoneAboutPage() {
  return (
    <section className="py-16 lg:py-24 bg-haven-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-haven-gold-dark">
            About Havenstone Realty
          </p>
          <h1 className="font-luxury text-4xl sm:text-5xl text-haven-charcoal leading-[1.08]">
            Property presentation guided by clarity and restraint.
          </h1>
          <p className="text-sm sm:text-base text-haven-muted leading-relaxed">
            Havenstone Realty represents residential sales, executive rentals, and property
            advisory with an emphasis on calm editorial design, verified details, and direct
            advisor relationships.
          </p>
          <p className="text-xs text-haven-gold-dark font-medium">
            Concept demonstration created by LumoraLabs — not a live brokerage.
          </p>
          <div className="pt-3">
            <Link
              href="/demos/havenstone/properties"
              className="inline-block px-7 py-3.5 bg-haven-charcoal text-haven-ivory text-xs font-semibold uppercase tracking-[0.16em] hover:bg-haven-gold-dark transition-colors"
            >
              Explore Sample Listings
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-haven-border">
            <Image
              src="/images/havenstone/penthouse-living.jpg"
              alt="Sunlit luxury penthouse interior with ivory sofa and oak flooring"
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
