import type { Metadata } from "next";
import { Mail, Globe2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/agency/ContactForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with LumoraLabs. Submit your brief for website development, redesign, lead generation, automation, or digital marketing.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-lumora-cream pt-16 pb-16 lg:pt-24 lg:pb-24 border-b border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-lumora-orange mb-4">
                  Contact LumoraLabs
                </p>
                <h1 className="text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-lumora-charcoal mb-5">
                  Let&apos;s talk about your project.
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-lumora-muted">
                  Share a few details about your business, industry, and goals. Clear briefs
                  help us give you a practical recommendation right away.
                </p>
              </div>

              <div className="space-y-5 pt-6 border-t border-lumora-border">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-lumora-orange shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-lumora-charcoal mb-1">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-medium text-lumora-ink hover:text-lumora-orange transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe2 className="w-5 h-5 text-lumora-orange shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-lumora-charcoal mb-1">
                      Availability
                    </p>
                    <p className="text-sm text-lumora-muted">
                      Serving businesses across Nigeria and internationally.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-lumora-border">
                <p className="text-xs font-bold uppercase tracking-wider text-lumora-charcoal mb-3">
                  WhatsApp Enquiry
                </p>
                <WhatsAppButton
                  message="Hello LumoraLabs, I would like to discuss a digital project for my business."
                  label="Message on WhatsApp"
                  className="px-5 py-3 bg-lumora-charcoal text-white text-sm font-semibold hover:bg-lumora-orange"
                  brandContext="LumoraLabs"
                />
              </div>

              <div className="pt-6 border-t border-lumora-border">
                <p className="text-xs font-bold uppercase tracking-wider text-lumora-charcoal mb-3">
                  Social Channels
                </p>
                <ul className="space-y-2 text-sm text-lumora-muted">
                  {siteConfig.social.instagram.enabled && (
                    <li>
                      Instagram:{" "}
                      <a
                        href={siteConfig.social.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lumora-charcoal font-medium hover:text-lumora-orange transition-colors"
                      >
                        {siteConfig.social.instagram.handle}
                      </a>
                    </li>
                  )}
                  {siteConfig.social.facebook.enabled && (
                    <li>
                      Facebook:{" "}
                      <a
                        href={siteConfig.social.facebook.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lumora-charcoal font-medium hover:text-lumora-orange transition-colors"
                      >
                        {siteConfig.social.facebook.handle}
                      </a>
                    </li>
                  )}
                  {siteConfig.social.tiktok.enabled && (
                    <li>
                      TikTok:{" "}
                      <a
                        href={siteConfig.social.tiktok.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lumora-charcoal font-medium hover:text-lumora-orange transition-colors"
                      >
                        {siteConfig.social.tiktok.handle}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-8 bg-lumora-surface border border-lumora-border p-6 sm:p-10">
              <h2 className="text-xl font-bold text-lumora-charcoal mb-2">
                Project Enquiry Brief
              </h2>
              <p className="text-sm text-lumora-muted mb-8">
                All fields marked with * are required.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
