import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { solvantaWhyChoose } from "@/data/solvanta";

export const metadata: Metadata = {
  title: "About — Solvanta Energy (Concept Demo)",
  description: "About Solvanta Energy, a conceptual solar and electrical website by LumoraLabs.",
};

export default function SolvantaAboutPage() {
  return (
    <>
      <section className="bg-solvanta-navy text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-solvanta-lime mb-4">
              About Solvanta Energy
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-6">
              Built on engineering discipline, not sales hype.
            </h1>
            <p className="text-base text-white/75 leading-relaxed mb-4">
              Solvanta Energy is positioned as a technical solar and electrical installation
              partner focused on honest load assessments, clean workmanship, and systems sized
              for long-term reliability.
            </p>
            <p className="text-xs text-solvanta-lime/90 font-medium">
              Note: This About page is part of a LumoraLabs concept demonstration.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15">
              <Image
                src="/images/solvanta/residential-solar.jpg"
                alt="Residential solar array seamlessly integrated onto a contemporary slate roof"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-solvanta-navy mb-10">
            Our Installation Standards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solvantaWhyChoose.map((item, idx) => (
              <div key={item.title} className="p-6 bg-solvanta-surface border border-slate-200">
                <span className="text-xs font-bold text-solvanta-lime-dark block mb-3">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-bold text-solvanta-navy mb-2">{item.title}</h3>
                <p className="text-sm text-solvanta-slate leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-solvanta-lime text-solvanta-navy text-sm font-bold hover:bg-solvanta-lime-dark transition-colors"
            >
              <span>Request a Site Assessment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
