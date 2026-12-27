import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { solvantaProjects } from "@/data/solvanta";

export const metadata: Metadata = {
  title: "Projects — Solvanta Energy (Concept Demo)",
  description: "Sample solar and electrical installation gallery for Solvanta Energy concept demo.",
};

export default function SolvantaProjectsPage() {
  return (
    <>
      <section className="bg-solvanta-navy text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-solvanta-lime mb-3">
            Project Gallery · Illustrative Samples
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Featured Installations
          </h1>
          <p className="text-base text-white/75 max-w-2xl">
            Illustrative entries demonstrating how residential, commercial, and industrial
            solar companies can showcase finished work cleanly.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {solvantaProjects.map((project) => (
            <article key={project.id} className="border border-slate-200 bg-solvanta-surface overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                  <span className="font-bold uppercase tracking-wider px-2.5 py-1 bg-solvanta-navy text-solvanta-lime">
                    {project.sector}
                  </span>
                  <span className="text-solvanta-slate font-medium">{project.locationLabel}</span>
                </div>
                <h2 className="text-xl font-bold text-solvanta-navy mb-2">{project.title}</h2>
                <p className="text-xs font-semibold text-solvanta-lime-dark mb-3">
                  {project.capacityLabel}
                </p>
                <p className="text-sm text-solvanta-slate leading-relaxed">{project.summary}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 bg-solvanta-lime text-solvanta-navy text-sm font-bold hover:bg-solvanta-lime-dark transition-colors"
          >
            <span>Request a Similar Installation Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
