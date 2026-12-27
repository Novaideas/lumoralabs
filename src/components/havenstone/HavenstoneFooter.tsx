import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { havenstoneConfig } from "@/data/havenstone";

export function HavenstoneFooter() {
  return (
    <footer className="bg-haven-charcoal text-haven-ivory border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link href="/demos/havenstone" className="inline-block mb-4">
              <span className="font-luxury text-xl font-semibold tracking-wide text-white">
                HAVENSTONE
              </span>
              <span className="block text-[9px] uppercase tracking-[0.32em] text-haven-gold mt-1">
                Realty
              </span>
            </Link>
            <p className="text-sm text-haven-ivory/65 max-w-md leading-relaxed mb-4">
              Curated residential sales, executive rentals, and attentive property advisory
              presented with editorial clarity.
            </p>
            <p className="text-xs text-haven-gold/90">{havenstoneConfig.locationNote}</p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-haven-ivory/45 mb-4">
              Portfolio
            </h3>
            <ul className="space-y-2.5 text-sm text-haven-ivory/75">
              <li>
                <Link href="/demos/havenstone/properties" className="hover:text-haven-gold transition-colors">
                  All Properties
                </Link>
              </li>
              <li>
                <Link href="/demos/havenstone/properties?type=Sale" className="hover:text-haven-gold transition-colors">
                  For Sale
                </Link>
              </li>
              <li>
                <Link href="/demos/havenstone/properties?type=Rent" className="hover:text-haven-gold transition-colors">
                  For Rent
                </Link>
              </li>
              <li>
                <Link href="/demos/havenstone/agents" className="hover:text-haven-gold transition-colors">
                  Our Advisors
                </Link>
              </li>
              <li>
                <Link href="/demos/havenstone/about" className="hover:text-haven-gold transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-haven-ivory/45 mb-4">
              Enquiries (Sample)
            </h3>
            <ul className="space-y-3 text-sm text-haven-ivory/75">
              <li>
                <a
                  href={havenstoneConfig.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-haven-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-haven-gold" aria-hidden="true" />
                  <span>{havenstoneConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${havenstoneConfig.email}`}
                  className="inline-flex items-center gap-2 hover:text-haven-gold transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-haven-gold shrink-0" aria-hidden="true" />
                  <span>{havenstoneConfig.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-haven-ivory/45">
          <p>Havenstone Realty — Concept Demonstration Website</p>
          <Link href="/portfolio/havenstone-realty" className="hover:text-haven-gold transition-colors">
            Read LumoraLabs Case Study &rarr;
          </Link>
        </div>
      </div>
    </footer>
  );
}
