import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Globe,
  RefreshCw,
  Target,
  Workflow,
  Share2,
  TrendingUp,
} from "lucide-react";
import { agencyServices } from "@/data/agency";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore LumoraLabs services: business website development, redesign, landing pages, lead generation, automation, social media management, and digital marketing.",
};

const serviceIcons = {
  Globe,
  RefreshCw,
  Target,
  Workflow,
  Share2,
  TrendingUp,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-lumora-cream pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lumora-orange mb-4">
              Our Services
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-lumora-charcoal mb-6">
              Digital solutions structured around real commercial outcomes.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-lumora-muted">
              Every service below explains what is involved, the business problem it solves,
              what you receive, who benefits most, and how to begin.
            </p>
          </div>

          <nav
            aria-label="Service quick links"
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {agencyServices.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-4 py-2 text-xs font-semibold bg-white border border-lumora-border text-lumora-charcoal hover:border-lumora-orange hover:text-lumora-orange transition-colors"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-lumora-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-lumora-border">
          {agencyServices.map((service, index) => {
            const Icon = serviceIcons[service.iconName];
            return (
              <article
                key={service.id}
                id={service.id}
                className="py-16 lg:py-24 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-11 h-11 bg-lumora-orange text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold tracking-[0.18em] text-lumora-muted">
                      SERVICE 0{index + 1}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-lumora-charcoal mb-4">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-lumora-muted mb-7">
                    {service.shortDescription}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-lumora-charcoal text-white text-sm font-semibold hover:bg-lumora-orange transition-colors"
                  >
                    <span>Discuss This Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-8 space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-lumora-orange mb-2.5">
                        What It Involves
                      </h3>
                      <p className="text-sm leading-relaxed text-lumora-ink/85">
                        {service.involves}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-lumora-orange mb-2.5">
                        Business Problem Solved
                      </h3>
                      <p className="text-sm leading-relaxed text-lumora-ink/85">
                        {service.problemSolved}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 bg-white border border-lumora-border">
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-lumora-charcoal mb-4">
                      What You Receive
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-lumora-ink/85"
                        >
                          <Check
                            className="w-4 h-4 text-lumora-orange shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-lumora-charcoal mb-2">
                        Who Benefits Most
                      </h3>
                      <p className="text-sm leading-relaxed text-lumora-muted">
                        {service.whoBenefits}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-lumora-charcoal mb-2">
                        How to Get Started
                      </h3>
                      <p className="text-sm leading-relaxed text-lumora-muted">
                        {service.howToStart}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-lumora-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mb-5">
            Not sure which combination fits your business?
          </h2>
          <p className="text-sm sm:text-base text-lumora-cream/75 mb-8 leading-relaxed">
            Share your goals and current online setup. We will recommend the clearest, most
            practical path forward.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
          >
            <span>Request a Project Consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
