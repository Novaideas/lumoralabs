import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

interface DemoBannerProps {
  projectName: string;
  caseStudyHref: string;
}

export function DemoBanner({ projectName, caseStudyHref }: DemoBannerProps) {
  return (
    <div className="w-full bg-[#141414] text-[#f8f5f0] border-b border-white/10 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[#f8f5f0]/80 hover:text-[#f9570e] transition-colors shrink-0 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>LumoraLabs</span>
          </Link>
          <span className="text-white/25 hidden sm:inline" aria-hidden="true">
            |
          </span>
          <p className="truncate text-[#f8f5f0]/75 hidden sm:block">
            <span className="text-[#f9570e] font-semibold uppercase tracking-wider mr-1.5">
              Concept Demo
            </span>
            {projectName} — Illustrative website built by LumoraLabs
          </p>
        </div>
        <Link
          href={caseStudyHref}
          className="inline-flex items-center gap-1.5 text-[#f8f5f0] hover:text-[#f9570e] transition-colors shrink-0 font-medium"
        >
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden xs:inline">View Case Study</span>
          <span className="xs:hidden">Case Study</span>
        </Link>
      </div>
    </div>
  );
}
