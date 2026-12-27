import Link from "next/link";
import { Mail, Phone, Sparkles } from "lucide-react";
import { purespaceConfig } from "@/data/purespace";

export function PureSpaceFooter() {
  return (
    <footer className="bg-pure-navy text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link href="/demos/purespace" className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 bg-pure-teal text-white flex items-center justify-center rounded-sm">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                PureSpace <span className="text-teal-300">Facilities</span>
              </span>
            </Link>
            <p className="text-sm text-white/70 max-w-md leading-relaxed mb-4">
              Dependable residential, commercial office, industrial cleaning, and integrated
              facilities management designed around accountability and hygiene standards.
            </p>
            <p className="text-xs text-teal-300/90">{purespaceConfig.locationNote}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/demos/purespace" className="hover:text-teal-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/demos/purespace/about" className="hover:text-teal-300 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/demos/purespace/services" className="hover:text-teal-300 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/demos/purespace/industries" className="hover:text-teal-300 transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link href="/demos/purespace/contact" className="hover:text-teal-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50 mb-4">
              Contracts (Sample)
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={purespaceConfig.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-teal-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-300" aria-hidden="true" />
                  <span>{purespaceConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${purespaceConfig.email}`}
                  className="inline-flex items-center gap-2 hover:text-teal-300 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                  <span>{purespaceConfig.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/50">
          <p>PureSpace Facilities — Concept Demonstration Website</p>
          <Link href="/portfolio/purespace-facilities" className="hover:text-teal-300 transition-colors">
            Read LumoraLabs Case Study &rarr;
          </Link>
        </div>
      </div>
    </footer>
  );
}
