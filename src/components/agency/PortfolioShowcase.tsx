"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, X } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { BrowserPreviewFrame } from "@/components/agency/BrowserPreviewFrame";

export function PortfolioShowcase() {
  const [activeProject, setActiveProject] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        {caseStudies.map((project, index) => (
          <article
            key={project.slug}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-lumora-orange"
                aria-label={`Preview ${project.projectName}`}
              >
                <BrowserPreviewFrame
                  src={project.heroImage}
                  alt={project.heroImageAlt}
                  label={project.projectName}
                  accentColor={project.palette[project.palette.length - 1]?.hex}
                />
              </button>
            </div>

            <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
              <div className="flex items-center gap-3 text-xs mb-3">
                <span className="font-bold uppercase tracking-[0.16em] text-lumora-orange">
                  0{index + 1} · {project.industry}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-lumora-charcoal mb-3">
                {project.projectName}
              </h2>
              <p className="text-[15px] leading-[1.7] text-lumora-ink/80 mb-6">
                {project.tagline}
              </p>

              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-lumora-charcoal mb-2.5">
                  Color Identity
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.palette.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 border border-lumora-border bg-lumora-cream text-xs font-medium text-lumora-charcoal"
                    >
                      <span
                        className="w-3.5 h-3.5 border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span>{swatch.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <ul className="flex flex-wrap gap-2 mb-8">
                {project.servicesDemonstrated.map((service) => (
                  <li
                    key={service}
                    className="text-xs px-3.5 py-1.5 bg-lumora-cream border border-lumora-border text-lumora-charcoal font-medium"
                  >
                    {service}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-lumora-charcoal text-lumora-charcoal text-sm font-semibold hover:bg-lumora-charcoal hover:text-white transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>View Project</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Preview Popup Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-preview-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-6xl h-[88vh] bg-white border border-lumora-border shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Top Bar */}
            <div className="px-4 sm:px-6 py-3.5 bg-lumora-charcoal text-white flex items-center justify-between gap-4 shrink-0 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-lumora-orange">
                  {activeProject.industry} · Concept Preview
                </p>
                <h3
                  id="portfolio-preview-title"
                  className="text-base sm:text-lg font-bold text-white truncate"
                >
                  {activeProject.projectName}
                </h3>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  onClick={() => setActiveProject(null)}
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-lumora-orange text-white text-xs font-semibold hover:bg-lumora-orange-dark transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="p-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close project preview"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Embedded Live Demo Interface */}
            <div className="flex-1 bg-lumora-cream relative">
              <iframe
                key={activeProject.slug}
                src={activeProject.demoHref}
                title={`${activeProject.projectName} interactive preview`}
                className="w-full h-full border-0 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
