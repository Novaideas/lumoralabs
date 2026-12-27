import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { PortfolioShowcase } from "@/components/agency/PortfolioShowcase";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Websites built for your industry—concept builds for solar energy, real estate, and commercial cleaning showcasing LumoraLabs design and enquiry architecture.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-lumora-cream pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lumora-orange mb-4">
              Portfolio
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-lumora-charcoal mb-5">
              Websites built for your industry
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.7] text-lumora-ink/80 mb-6">
              Explore concept builds tailored for solar energy, real estate, and commercial
              cleaning—showing how LumoraLabs structures visual identity, clear messaging,
              and enquiry workflows for each market.
            </p>
            <div className="inline-flex items-start gap-2.5 p-4 bg-white border border-lumora-border text-xs sm:text-sm text-lumora-ink/80 leading-relaxed">
              <Info className="w-4 h-4 text-lumora-orange shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-lumora-charcoal">Transparency note:</strong> Solvanta
                Energy, Havenstone Realty, and PureSpace Facilities are concept projects created
                by LumoraLabs to showcase capability—not commercial client engagements.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-lumora-border">
        <PortfolioShowcase />
      </section>

      <section className="py-16 lg:py-20 bg-lumora-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-lumora-orange mb-3">
            Start a Conversation
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] leading-[1.15] mb-5">
            Want a tailored website built for your industry?
          </h2>
          <p className="text-sm sm:text-[15px] text-lumora-cream/75 mb-8 leading-[1.7]">
            Share your goals, timeline, and target market. We will propose a clear, practical
            solution tailored to your business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
