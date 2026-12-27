import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { agencyIndustries } from "@/data/agency";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "How LumoraLabs serves solar & electrical installers, real estate agencies, and commercial cleaning companies with bespoke websites and enquiry systems.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-lumora-cream pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lumora-orange mb-4">
              Industries We Focus On
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-lumora-charcoal mb-6">
              Built around how your customers actually decide and enquire.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-lumora-muted">
              We focus on three priority service sectors—with tailored strategies, clear
              positioning, and structured enquiry workflows built for how buyers decide.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="divide-y divide-lumora-border">
          {agencyIndustries.map((industry, idx) => (
            <article key={industry.id} id={industry.id} className="py-16 lg:py-24 scroll-mt-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="relative aspect-[4/3] w-full overflow-hidden border border-lumora-border">
                      <Image
                        src={industry.image}
                        alt={industry.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-lumora-orange mb-3">
                      Sector 0{idx + 1}
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-lumora-charcoal mb-3">
                      {industry.title}
                    </h2>
                    <p className="text-base font-medium text-lumora-ink/80 mb-4">
                      {industry.subtitle}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-lumora-muted mb-8">
                      {industry.intro}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-9">
                      <div className="p-6 bg-lumora-cream border border-lumora-border">
                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-lumora-charcoal mb-4 inline-flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-lumora-orange" aria-hidden="true" />
                          Common Challenges
                        </h3>
                        <ul className="space-y-3 text-sm text-lumora-muted leading-relaxed">
                          {industry.challenges.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-6 bg-lumora-cream border border-lumora-border">
                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-lumora-charcoal mb-4 inline-flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-lumora-orange" aria-hidden="true" />
                          Solutions We Provide
                        </h3>
                        <ul className="space-y-3 text-sm text-lumora-ink/85 leading-relaxed">
                          {industry.solutions.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
                      >
                        <span>Discuss a Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={industry.caseStudyHref}
                        className="inline-flex items-center gap-2 px-6 py-3.5 border border-lumora-charcoal text-lumora-charcoal text-sm font-semibold hover:bg-lumora-charcoal hover:text-white transition-colors"
                      >
                        <span>Read Case Study</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
