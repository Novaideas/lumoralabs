import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AgencyFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-lumora-charcoal text-lumora-cream border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-6">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <span
                className="w-8 h-8 bg-lumora-orange flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <span className="w-3 h-3 bg-lumora-cream" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Lumora<span className="text-lumora-orange">Labs</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-lumora-cream/70 max-w-sm mb-6">
              {siteConfig.tagline} Serving ambitious businesses in Nigeria and internationally.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-lumora-orange transition-colors"
            >
              <Mail className="w-4 h-4 text-lumora-orange" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-lumora-cream/50 mb-4">
              Agency
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-lumora-cream/80 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-lumora-cream/80 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-lumora-cream/80 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-lumora-cream/50 mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm">
              {siteConfig.social.instagram.enabled && (
                <li>
                  <a
                    href={siteConfig.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lumora-cream/80 hover:text-white transition-colors"
                  >
                    Instagram ({siteConfig.social.instagram.handle})
                  </a>
                </li>
              )}
              {siteConfig.social.facebook.enabled && (
                <li>
                  <a
                    href={siteConfig.social.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lumora-cream/80 hover:text-white transition-colors"
                  >
                    Facebook ({siteConfig.social.facebook.handle})
                  </a>
                </li>
              )}
              {siteConfig.social.tiktok.enabled && (
                <li>
                  <a
                    href={siteConfig.social.tiktok.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lumora-cream/80 hover:text-white transition-colors"
                  >
                    TikTok ({siteConfig.social.tiktok.handle})
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-lumora-cream/55">
          <p>&copy; {year} {siteConfig.name}. All rights reserved.</p>
          <p>
            Digital experiences and customer acquisition systems built for growth.
          </p>
        </div>
      </div>
    </footer>
  );
}
