import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Sun,
  BatteryCharging,
  Building2,
  Zap,
  ShieldCheck,
  Wrench,
  Check,
  Phone,
  Mail,
} from "lucide-react";
import {
  solvantaConfig,
  solvantaServices,
  solvantaProjects,
  solvantaWhyChoose,
  solvantaSampleTestimonials,
} from "@/data/solvanta";
import { SolvantaQuoteForm } from "@/components/solvanta/SolvantaQuoteForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const metadata: Metadata = {
  title: "Solvanta Energy (Concept Demo) — Solar & Electrical Solutions",
  description:
    "Conceptual solar energy and electrical installation company website designed by LumoraLabs.",
};

const iconMap = {
  Sun,
  BatteryCharging,
  Building2,
  Zap,
  ShieldCheck,
  Wrench,
};

export default function SolvantaHomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative bg-solvanta-navy text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-[0.16em] text-solvanta-lime mb-6">
              <span className="w-2 h-2 rounded-full bg-solvanta-lime" aria-hidden="true" />
              <span>Residential · Commercial · Electrical</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.06] mb-6">
              Reliable Solar Energy Engineered for{" "}
              <span className="text-solvanta-lime">Zero Downtime.</span>
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl mb-9">
              From silent home lithium backup systems to commercial rooftop arrays and
              standards-led electrical distribution, Solvanta delivers clean power built to
              last.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-solvanta-lime text-solvanta-navy text-sm font-bold hover:bg-solvanta-lime-dark transition-colors"
              >
                <span>Request a Free Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/demos/solvanta/projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/25 text-white text-sm font-semibold hover:border-solvanta-lime hover:text-solvanta-lime transition-colors"
              >
                <span>View Installations</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15">
              <Image
                src="/images/solvanta/hero-solar.jpg"
                alt="Commercial rooftop fitted with dark monocrystalline solar panels under a deep navy twilight sky"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-3 border-x border-b border-white/15 bg-solvanta-navy-light text-xs">
              <div className="p-4 border-r border-white/10">
                <span className="block text-solvanta-lime font-bold uppercase tracking-wider mb-1">
                  Sizing
                </span>
                <span className="text-white/80">Load-first audits</span>
              </div>
              <div className="p-4 border-r border-white/10">
                <span className="block text-solvanta-lime font-bold uppercase tracking-wider mb-1">
                  Safety
                </span>
                <span className="text-white/80">Neat protection boards</span>
              </div>
              <div className="p-4">
                <span className="block text-solvanta-lime font-bold uppercase tracking-wider mb-1">
                  Support
                </span>
                <span className="text-white/80">Ongoing maintenance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOLAR INSTALLATION SERVICES */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-solvanta-lime-dark mb-3">
                Core Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-solvanta-navy">
                Solar, storage, and electrical services under one technical team.
              </h2>
            </div>
            <Link
              href="/demos/solvanta/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-solvanta-navy hover:text-solvanta-lime-dark transition-colors shrink-0"
            >
              <span>All services</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solvantaServices.map((service) => {
              const Icon = iconMap[service.iconName];
              return (
                <div
                  key={service.id}
                  className="p-7 bg-solvanta-surface border border-slate-200 hover:border-solvanta-navy transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-10 h-10 bg-solvanta-navy text-solvanta-lime flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-solvanta-slate">
                        {service.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-solvanta-navy mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-solvanta-slate leading-relaxed mb-5">
                      {service.summary}
                    </p>
                  </div>
                  <Link
                    href="/demos/solvanta/services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-solvanta-navy hover:text-solvanta-lime-dark transition-colors w-fit"
                  >
                    <span>Explore specs</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. RESIDENTIAL & COMMERCIAL SOLUTIONS */}
      <section className="py-20 bg-solvanta-surface border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/solvanta/residential-solar.jpg"
                alt="Contemporary white stucco home with integrated flush black solar panels"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-solvanta-lime-dark mb-2">
                  Residential Energy
                </p>
                <h3 className="text-2xl font-bold text-solvanta-navy mb-3">
                  Quiet, automatic power for modern homes
                </h3>
                <ul className="space-y-2.5 text-sm text-solvanta-slate mb-6">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-solvanta-lime-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Flush-mounted rooftop arrays that respect your architecture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-solvanta-lime-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Lithium battery banks sized for overnight refrigeration, fans, and work-from-home needs</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-solvanta-navy hover:text-solvanta-lime-dark transition-colors w-fit"
              >
                <span>Plan a home system</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="bg-solvanta-navy text-white overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/solvanta/hero-solar.jpg"
                alt="Large commercial building rooftop equipped with structured solar panel arrays"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-solvanta-lime mb-2">
                  Commercial &amp; Industrial
                </p>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Scalable daytime energy for operations
                </h3>
                <ul className="space-y-2.5 text-sm text-white/75 mb-6">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-solvanta-lime shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Engineered for offices, clinics, retail plazas, and warehouses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-solvanta-lime shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Phased installation plans scheduled to minimize operational disruption</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-solvanta-lime hover:text-white transition-colors w-fit"
              >
                <span>Request commercial assessment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 & 6. FEATURED INSTALLATIONS / PROJECT GALLERY */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-solvanta-lime-dark mb-2">
                Project Gallery · Sample Showcase
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-solvanta-navy">
                Featured Installations
              </h2>
            </div>
            <Link
              href="/demos/solvanta/projects"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-solvanta-navy hover:text-solvanta-lime-dark"
            >
              <span>Full project gallery</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solvantaProjects.slice(0, 2).map((project) => (
              <article key={project.id} className="group border border-slate-200 bg-solvanta-surface">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                    <span className="font-bold uppercase tracking-wider text-solvanta-lime-dark">
                      {project.sector}
                    </span>
                    <span className="text-solvanta-slate">{project.capacityLabel}</span>
                  </div>
                  <h3 className="text-xl font-bold text-solvanta-navy mb-2">{project.title}</h3>
                  <p className="text-sm text-solvanta-slate leading-relaxed">{project.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE SOLVANTA */}
      <section className="py-20 bg-solvanta-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-solvanta-lime mb-2">
              Why Choose Solvanta
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Discipline at every step—from load audit to commissioning.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solvantaWhyChoose.map((item, i) => (
              <div key={item.title} className="p-6 border border-white/15 bg-solvanta-navy-light">
                <span className="text-xs font-bold text-solvanta-lime block mb-3">0{i + 1}</span>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SAMPLE TESTIMONIALS */}
      <section className="py-20 bg-solvanta-surface border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="inline-block px-2.5 py-1 bg-solvanta-navy text-solvanta-lime text-[10px] font-bold uppercase tracking-widest mb-3">
              Sample Content · Concept Demo
            </span>
            <h2 className="text-3xl font-bold text-solvanta-navy">
              Client Feedback Placement
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solvantaSampleTestimonials.map((t) => (
              <blockquote key={t.author} className="p-7 bg-white border border-slate-200 flex flex-col justify-between">
                <p className="text-sm leading-relaxed text-solvanta-slate mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-solvanta-navy">{t.author}</p>
                  <p className="text-xs text-solvanta-slate">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. REQUEST A QUOTATION */}
      <section id="quote" className="py-20 lg:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-solvanta-lime-dark">
              Request a Quotation
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-solvanta-navy">
              Tell us about your power requirements.
            </h2>
            <p className="text-sm text-solvanta-slate leading-relaxed">
              Complete the structured brief so our engineering team can prepare an accurate
              preliminary recommendation and site-visit plan.
            </p>
            <div className="pt-4 border-t border-slate-200 space-y-3 text-sm">
              <a
                href={solvantaConfig.phoneHref}
                className="flex items-center gap-2.5 text-solvanta-navy font-semibold hover:text-solvanta-lime-dark"
              >
                <Phone className="w-4 h-4 text-solvanta-lime-dark" aria-hidden="true" />
                <span>{solvantaConfig.phone} (Sample)</span>
              </a>
              <a
                href={`mailto:${solvantaConfig.email}`}
                className="flex items-center gap-2.5 text-solvanta-navy font-semibold hover:text-solvanta-lime-dark break-all"
              >
                <Mail className="w-4 h-4 text-solvanta-lime-dark shrink-0" aria-hidden="true" />
                <span>{solvantaConfig.email}</span>
              </a>
            </div>
            <WhatsAppButton
              message="Hello Solvanta Energy, I would like to request a solar installation quote."
              label="WhatsApp Enquiry"
              className="px-5 py-3 bg-solvanta-navy text-white text-sm font-semibold hover:bg-solvanta-navy-light"
              brandContext="Solvanta Energy (Demo)"
            />
          </div>

          <div className="lg:col-span-8 p-6 sm:p-9 bg-solvanta-surface border border-slate-200">
            <SolvantaQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
