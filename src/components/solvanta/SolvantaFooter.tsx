import Link from "next/link";
import { Sun, Phone, Mail } from "lucide-react";
import { solvantaConfig } from "@/data/solvanta";

export function SolvantaFooter() {
  return (
    <footer className="bg-solvanta-navy text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link href="/demos/solvanta" className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 bg-solvanta-lime text-solvanta-navy flex items-center justify-center">
                <Sun className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                SOLVANTA <span className="text-solvanta-lime">ENERGY</span>
              </span>
            </Link>
            <p className="text-sm text-white/70 max-w-md leading-relaxed mb-5">
              Engineered solar energy, lithium battery storage, and standards-led electrical
              installations for homes, commercial facilities, and industrial operations.
            </p>
            <p className="text-xs text-solvanta-lime/90 font-medium">
              {solvantaConfig.locationNote}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/50 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/demos/solvanta" className="hover:text-solvanta-lime transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/demos/solvanta/about" className="hover:text-solvanta-lime transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/demos/solvanta/services" className="hover:text-solvanta-lime transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/demos/solvanta/projects" className="hover:text-solvanta-lime transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/demos/solvanta/contact" className="hover:text-solvanta-lime transition-colors">
                  Contact &amp; Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white/50 mb-4">
              Direct Contact (Sample)
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={solvantaConfig.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-solvanta-lime transition-colors"
                >
                  <Phone className="w-4 h-4 text-solvanta-lime" aria-hidden="true" />
                  <span>{solvantaConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${solvantaConfig.email}`}
                  className="inline-flex items-center gap-2 hover:text-solvanta-lime transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-solvanta-lime shrink-0" aria-hidden="true" />
                  <span>{solvantaConfig.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/50">
          <p>Solvanta Energy — Concept Demonstration Website</p>
          <Link href="/portfolio/solvanta-energy" className="hover:text-solvanta-lime transition-colors">
            Read LumoraLabs Case Study &rarr;
          </Link>
        </div>
      </div>
    </footer>
  );
}
