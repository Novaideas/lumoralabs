import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how LumoraLabs combines web development, creative design, digital strategy, automation, and customer acquisition solutions to help businesses grow.",
};

const disciplines = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Fast, accessible, responsive websites engineered with clean architecture that remain easy to maintain and scale.",
  },
  {
    number: "02",
    title: "Creative Design",
    description:
      "Calm, intentional typography, layout hierarchy, and visual identity tailored to the specific trust signals of your market.",
  },
  {
    number: "03",
    title: "Digital Strategy",
    description:
      "Clear positioning, messaging structure, and user journeys built around how real customers research and contact service providers.",
  },
  {
    number: "04",
    title: "Automation",
    description:
      "Structured enquiry forms and workflow integrations ready to connect cleanly with your email inbox, spreadsheets, or CRM.",
  },
  {
    number: "05",
    title: "Customer Acquisition Solutions",
    description:
      "Landing pages, content direction, social presence, and conversion paths working together to turn attention into enquiries.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-lumora-cream pt-16 pb-16 lg:pt-24 lg:pb-24 border-b border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-lumora-orange mb-4">
                About LumoraLabs
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-lumora-charcoal mb-6">
                Solving real business problems through thoughtful digital work.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-lumora-muted mb-5">
                LumoraLabs was created with a simple belief: businesses deserve websites and
                digital systems that actually support sales—not forgettable templates built
                just to tick a box.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-lumora-muted">
                We serve ambitious businesses in Nigeria and internationally, bringing strategy,
                clean design, and dependable engineering together in one focused studio.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-lumora-border bg-white">
                <Image
                  src="/images/agency/studio-strategy.jpg"
                  alt="LumoraLabs minimalist creative workspace with timber table, wireframes, and orange accent notebook"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Combined Disciplines */}
      <section className="py-20 lg:py-28 bg-white border-b border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lumora-orange mb-3">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-lumora-charcoal">
              Five disciplines working together under one roof.
            </h2>
          </div>

          <div className="divide-y divide-lumora-border border-t border-b border-lumora-border">
            {disciplines.map((d) => (
              <div
                key={d.number}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <span className="md:col-span-1 text-sm font-extrabold text-lumora-orange">
                  {d.number}
                </span>
                <h3 className="md:col-span-4 text-xl font-bold text-lumora-charcoal">
                  {d.title}
                </h3>
                <p className="md:col-span-7 text-sm sm:text-base leading-relaxed text-lumora-muted">
                  {d.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-lumora-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mb-5">
            Ready to discuss your next project?
          </h2>
          <p className="text-sm sm:text-base text-lumora-cream/75 mb-8">
            Tell us what you are building and how we can help move your business forward.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
