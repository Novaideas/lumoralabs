import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study Not Found" };
  return {
    title: `${study.projectName} — Concept Case Study`,
    description: study.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const otherStudies = caseStudies.filter((s) => s.slug !== study.slug);

  return (
    <>
      {/* 1. Header & Project Overview */}
      <section className="bg-lumora-cream pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lumora-muted hover:text-lumora-orange transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 bg-lumora-charcoal text-white text-[11px] font-bold uppercase tracking-widest">
                  Concept Case Study
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-lumora-orange">
                  {study.industry}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-lumora-charcoal mb-5">
                {study.projectName}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-lumora-muted max-w-2xl">
                {study.overview}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
              >
                <span>Start a Similar Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden border border-lumora-border bg-white">
            <Image
              src={study.heroImage}
              alt={study.heroImageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Main 12-part Case Study Content */}
      <section className="py-16 lg:py-24 bg-white border-b border-lumora-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Disclaimer banner */}
          <div className="p-5 bg-lumora-cream border border-lumora-border flex items-start gap-3 text-sm text-lumora-muted">
            <Info className="w-4 h-4 text-lumora-orange shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-lumora-charcoal">Concept Demonstration:</strong> This
              case study documents a conceptual design and engineering project built by
              LumoraLabs. Outcomes below are described strictly as intended business benefits,
              not fabricated client metrics.
            </p>
          </div>

          {/* 2. Industry & 3. Business Challenge */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-lumora-border pt-10">
            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-orange mb-2">
                01 · Business Challenge
              </h2>
              <p className="text-sm font-semibold text-lumora-charcoal">{study.industry}</p>
            </div>
            <div className="md:col-span-8">
              <p className="text-base leading-relaxed text-lumora-ink/85">
                {study.businessChallenge}
              </p>
            </div>
          </div>

          {/* 4. Project Objectives */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-lumora-border pt-10">
            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-orange">
                02 · Project Objectives
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul className="space-y-3">
                {study.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm sm:text-base text-lumora-ink/85">
                    <Check className="w-4 h-4 text-lumora-orange shrink-0 mt-1" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 5. Proposed Digital Strategy */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-lumora-border pt-10">
            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-orange">
                03 · Digital Strategy
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base leading-relaxed text-lumora-ink/85">
                {study.digitalStrategy}
              </p>
            </div>
          </div>

          {/* 6. Design Direction & Palette */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-lumora-border pt-10">
            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-orange">
                04 · Design Direction
              </h2>
            </div>
            <div className="md:col-span-8 space-y-6">
              <p className="text-base leading-relaxed text-lumora-ink/85">
                {study.designDirection}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {study.palette.map((swatch) => (
                  <div key={swatch.name} className="border border-lumora-border bg-lumora-cream">
                    <div
                      className="h-16 w-full border-b border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="p-2.5 text-xs">
                      <p className="font-semibold text-lumora-charcoal">{swatch.name}</p>
                      <p className="text-lumora-muted uppercase">{swatch.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 7. Features Developed */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-lumora-border pt-10">
            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-orange">
                05 · Features Developed
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul className="space-y-3">
                {study.featuresDeveloped.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm sm:text-base text-lumora-ink/85">
                    <Check className="w-4 h-4 text-lumora-orange shrink-0 mt-1" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 8 & 9. Responsive Design Previews & Visuals */}
          <div className="border-t border-lumora-border pt-10">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-orange mb-6">
              06 · Responsive Visual Previews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-8 border border-lumora-border bg-lumora-cream p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-lumora-muted mb-2">
                  Desktop View Composition
                </p>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-lumora-border bg-white">
                  <Image
                    src={study.heroImage}
                    alt={`${study.projectName} desktop visual preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-4 border border-lumora-border bg-lumora-cream p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-lumora-muted mb-2">
                  Secondary &amp; Mobile Visual
                </p>
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-lumora-border bg-white">
                  <Image
                    src={study.previewSecondaryImage}
                    alt={study.previewSecondaryAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 10. Technology Used */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-lumora-border pt-10">
            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-orange">
                07 · Technology Used
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-wrap gap-2.5">
              {study.technologiesUsed.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-lumora-cream border border-lumora-border text-sm font-medium text-lumora-charcoal"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* 11. Intended Outcomes (No fabricated results) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-lumora-border pt-10">
            <div className="md:col-span-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-orange">
                08 · Intended Benefits
              </h2>
              <p className="text-xs text-lumora-muted mt-2">
                Expected business value for a real client adopting this architecture.
              </p>
            </div>
            <div className="md:col-span-8">
              <ul className="space-y-3">
                {study.intendedOutcomes.map((out) => (
                  <li key={out} className="flex items-start gap-3 text-sm sm:text-base text-lumora-ink/85">
                    <span className="w-2 h-2 bg-lumora-orange rounded-full shrink-0 mt-2" aria-hidden="true" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CTA */}
      <section className="py-20 bg-lumora-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-lumora-orange mb-3">
            Want a Similar Solution?
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mb-5">
            Let&apos;s tailor a website like {study.projectName} for your business.
          </h2>
          <p className="text-sm sm:text-base text-lumora-cream/75 mb-8">
            Send us a brief to discuss scope, timeline, and custom branding for your company.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
            >
              <span>Request a Similar Solution</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cross-navigation to other case studies */}
      <section className="py-16 bg-lumora-cream border-t border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-lumora-muted mb-6">
            Explore Other Concept Projects
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherStudies.map((other) => (
              <Link
                key={other.slug}
                href={`/portfolio/${other.slug}`}
                className="group p-6 bg-white border border-lumora-border hover:border-lumora-orange transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-lumora-orange block mb-1">
                    {other.industry}
                  </span>
                  <h3 className="text-xl font-bold text-lumora-charcoal group-hover:text-lumora-orange transition-colors">
                    {other.projectName}
                  </h3>
                </div>
                <ArrowRight className="w-5 h-5 text-lumora-charcoal group-hover:text-lumora-orange transition-colors shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
