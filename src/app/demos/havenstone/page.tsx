import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import {
  havenstoneProperties,
  havenstoneAgents,
  havenstoneSampleTestimonials,
} from "@/data/havenstone";
import { PropertyCard } from "@/components/havenstone/PropertyCard";
import { PropertyEnquiryForm } from "@/components/havenstone/PropertyEnquiryForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const metadata: Metadata = {
  title: "Havenstone Realty (Concept Demo) — Curated Real Estate",
  description:
    "Conceptual luxury real estate website designed by LumoraLabs featuring property search, filters, galleries, and advisor profiles.",
};

export default function HavenstoneHomePage() {
  const featured = havenstoneProperties.filter((p) => p.featured);
  const forSale = havenstoneProperties.filter((p) => p.listingType === "Sale").slice(0, 3);
  const forRent = havenstoneProperties.filter((p) => p.listingType === "Rent").slice(0, 3);

  return (
    <>
      {/* 1. LUXURY HERO */}
      <section className="relative bg-haven-charcoal text-haven-ivory min-h-[76vh] flex items-end overflow-hidden">
        <Image
          src="/images/havenstone/hero-villa.jpg"
          alt="Contemporary travertine and glass luxury villa at twilight with infinity pool"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-haven-charcoal via-haven-charcoal/45 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-haven-gold mb-4">
            Private Brokerage &amp; Property Advisory · Sample Portfolio
          </p>
          <h1 className="font-luxury text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.06] max-w-3xl mb-6">
            Residences of quiet distinction, thoughtfully represented.
          </h1>

          {/* 2. PROPERTY SEARCH INTERFACE */}
          <form
            action="/demos/havenstone/properties"
            method="get"
            className="mt-8 bg-haven-ivory text-haven-charcoal p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 max-w-4xl border border-haven-border shadow-xl"
          >
            <div className="sm:col-span-2">
              <label htmlFor="hero-search-note" className="block text-[10px] font-semibold uppercase tracking-wider text-haven-muted mb-1">
                Browse Portfolio
              </label>
              <div className="flex items-center gap-2 border-b border-haven-border pb-1.5">
                <Search className="w-4 h-4 text-haven-gold-dark shrink-0" aria-hidden="true" />
                <span className="text-sm text-haven-charcoal/80 truncate">
                  Ikoyi, Victoria Island, Lekki &amp; Abuja
                </span>
              </div>
            </div>
            <div>
              <label htmlFor="hs-home-type" className="block text-[10px] font-semibold uppercase tracking-wider text-haven-muted mb-1">
                Listing Type
              </label>
              <select
                id="hs-home-type"
                name="type"
                defaultValue="All"
                className="w-full bg-transparent border-b border-haven-border pb-1.5 text-sm font-medium focus:outline-none focus:border-haven-gold"
              >
                <option value="All">Buy &amp; Rent</option>
                <option value="Sale">For Sale</option>
                <option value="Rent">For Rent</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full px-5 py-3 bg-haven-charcoal text-haven-ivory text-xs font-semibold uppercase tracking-[0.16em] hover:bg-haven-gold-dark transition-colors cursor-pointer self-end"
            >
              Search Listings
            </button>
          </form>
        </div>
      </section>

      {/* 3. FEATURED PROPERTIES */}
      <section className="py-20 lg:py-24 bg-haven-ivory border-b border-haven-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-haven-gold-dark mb-2">
                Featured Collection · Sample Data
              </p>
              <h2 className="font-luxury text-3xl sm:text-4xl text-haven-charcoal">
                Selected Residences
              </h2>
            </div>
            <Link
              href="/demos/havenstone/properties"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-haven-charcoal hover:text-haven-gold-dark transition-colors"
            >
              <span>View all properties</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featured.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROPERTIES FOR SALE */}
      <section className="py-20 bg-white border-b border-haven-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="font-luxury text-3xl text-haven-charcoal">Properties for Sale</h2>
            <Link
              href="/demos/havenstone/properties?type=Sale"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-haven-gold-dark hover:underline"
            >
              Browse Sales &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {forSale.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROPERTIES FOR RENT */}
      <section className="py-20 bg-haven-stone border-b border-haven-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="font-luxury text-3xl text-haven-charcoal">Executive Rentals</h2>
            <Link
              href="/demos/havenstone/properties?type=Rent"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-haven-gold-dark hover:underline"
            >
              Browse Rentals &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {forRent.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE HAVENSTONE */}
      <section className="py-20 bg-haven-charcoal text-haven-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-haven-gold mb-3">
              The Havenstone Standard
            </p>
            <h2 className="font-luxury text-3xl sm:text-4xl leading-[1.15] mb-5">
              Measured guidance for significant property decisions.
            </h2>
            <p className="text-sm text-haven-ivory/70 leading-relaxed">
              Every listing is curated for architectural quality, clear documentation, and
              calm presentation—making buying, leasing, and management straightforward.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "Curated Inventory",
                desc: "Focused selection of villas, penthouses, executive apartments, and commercial suites.",
              },
              {
                title: "Discreet Representation",
                desc: "Dedicated advisors coordinating private viewings and tailored shortlists.",
              },
              {
                title: "Transparent Details",
                desc: "Clear layouts, photography galleries, and direct property enquiries.",
              },
              {
                title: "Sales & Management",
                desc: "End-to-end support across acquisitions, leasing, and ongoing landlord care.",
              },
            ].map((item) => (
              <div key={item.title} className="p-6 border border-white/15">
                <h3 className="font-luxury text-xl text-haven-gold mb-2">{item.title}</h3>
                <p className="text-sm text-haven-ivory/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AGENT PROFILES */}
      <section className="py-20 bg-haven-ivory border-b border-haven-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-haven-gold-dark mb-2">
                Advisory Team · Sample Profiles
              </p>
              <h2 className="font-luxury text-3xl text-haven-charcoal">Our Advisors</h2>
            </div>
            <Link
              href="/demos/havenstone/agents"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-haven-charcoal hover:text-haven-gold-dark"
            >
              Meet all advisors &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {havenstoneAgents.map((agent) => (
              <div key={agent.id} className="p-7 bg-white border border-haven-border">
                <div className="w-14 h-14 bg-haven-stone border border-haven-gold/40 flex items-center justify-center font-luxury text-lg text-haven-charcoal mb-5">
                  {agent.initials}
                </div>
                <h3 className="font-luxury text-xl text-haven-charcoal">{agent.name}</h3>
                <p className="text-xs text-haven-gold-dark font-semibold uppercase tracking-wider mt-1 mb-3">
                  {agent.focus}
                </p>
                <p className="text-sm text-haven-muted leading-relaxed">{agent.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SAMPLE TESTIMONIALS */}
      <section className="py-20 bg-white border-b border-haven-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-2.5 py-1 bg-haven-stone text-haven-gold-dark text-[10px] font-semibold uppercase tracking-[0.18em] mb-3">
            Sample Content · Concept Demo
          </span>
          <h2 className="font-luxury text-3xl text-haven-charcoal mb-10">
            Client Perspectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {havenstoneSampleTestimonials.map((t) => (
              <blockquote key={t.author} className="p-7 bg-haven-ivory border border-haven-border">
                <p className="text-sm leading-relaxed text-haven-muted mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer>
                  <p className="font-luxury text-base text-haven-charcoal">{t.author}</p>
                  <p className="text-xs text-haven-muted">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT & ENQUIRY */}
      <section className="py-20 bg-haven-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-haven-gold-dark">
              Private Consultation
            </p>
            <h2 className="font-luxury text-3xl sm:text-4xl text-haven-charcoal">
              Speak with a property advisor.
            </h2>
            <p className="text-sm text-haven-muted leading-relaxed">
              Looking to acquire, lease, or list a property? Share your criteria and our
              advisory team will respond promptly.
            </p>
            <WhatsAppButton
              message="Hello Havenstone Realty, I would like to enquire about available properties."
              label="WhatsApp Advisory"
              className="px-5 py-3 bg-haven-charcoal text-haven-ivory text-xs font-semibold uppercase tracking-[0.14em] hover:bg-haven-gold-dark"
              brandContext="Havenstone Realty (Demo)"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-9 bg-white border border-haven-border">
            <PropertyEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
