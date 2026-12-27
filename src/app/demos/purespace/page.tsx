import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Home,
  Building2,
  Factory,
  ClipboardCheck,
  Check,
  Phone,
  Mail,
} from "lucide-react";
import {
  purespaceConfig,
  purespaceServices,
  purespaceProcess,
  purespaceSampleTestimonials,
} from "@/data/purespace";
import { PureSpaceQuoteForm } from "@/components/purespace/PureSpaceQuoteForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const metadata: Metadata = {
  title: "PureSpace Facilities (Concept Demo) — Commercial Cleaning & FM",
  description:
    "Conceptual corporate cleaning and facilities management website designed by LumoraLabs.",
};

const iconMap = { Home, Building2, Factory, ClipboardCheck };

export default function PureSpaceHomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="bg-pure-navy text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block px-3 py-1 bg-pure-teal/20 border border-teal-400/30 text-teal-300 text-xs font-semibold uppercase tracking-[0.16em] mb-6">
              Commercial Cleaning &amp; Facilities Management
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-6">
              Spotless Environments. Dependable Corporate Care.
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl mb-9">
              Structured cleaning programs and facilities management for offices, estates,
              industrial hubs, and residences—delivered with clear checklists and consistent
              supervision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-pure-teal text-white text-sm font-semibold hover:bg-pure-teal-dark transition-colors"
              >
                <span>Request a Service Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/demos/purespace/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/25 text-white text-sm font-semibold hover:border-teal-300 hover:text-teal-300 transition-colors"
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15">
              <Image
                src="/images/purespace/hero-lobby.jpg"
                alt="Immaculate modern corporate lobby with gleaming marble floors and clean glass facade"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2–6. CLEANING SERVICE CATEGORIES (Residential, Commercial, Industrial, FM) */}
      <section className="py-20 lg:py-24 bg-white border-b border-pure-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-pure-teal mb-3">
              Service Categories
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-pure-navy">
              Dedicated cleaning and maintenance programs tailored to every space.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {purespaceServices.map((service) => {
              const Icon = iconMap[service.iconName];
              return (
                <article
                  key={service.id}
                  className="p-8 bg-pure-grey/60 border border-pure-border hover:border-pure-teal transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <span className="w-11 h-11 bg-pure-navy text-teal-300 flex items-center justify-center rounded-sm shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-xl font-bold text-pure-navy">{service.title}</h3>
                    </div>
                    <p className="text-sm text-pure-slate leading-relaxed mb-5">
                      {service.summary}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-pure-navy">
                          <Check className="w-4 h-4 text-pure-teal shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-xs text-pure-slate pt-4 border-t border-pure-border">
                    <strong className="text-pure-navy">Ideal for:</strong> {service.idealFor}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE PURESPACE */}
      <section className="py-20 bg-pure-grey border-b border-pure-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-pure-teal mb-3">
              Why Choose PureSpace
            </p>
            <h2 className="text-3xl font-bold text-pure-navy mb-4">
              Consistency corporate teams can depend on.
            </h2>
            <p className="text-sm text-pure-slate leading-relaxed">
              We build trust through documented checklists, reliable scheduling, appropriate
              equipment, and calm supervisor oversight on every contract.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "Documented Checklists",
                desc: "Clear room-by-room scopes so nothing is overlooked between shifts.",
              },
              {
                title: "Discreet Scheduling",
                desc: "Early morning, evening, or weekend windows aligned with business hours.",
              },
              {
                title: "Safe Surface Care",
                desc: "Appropriate products selected for stone, glass, timber, and industrial concrete.",
              },
              {
                title: "Single-Point Accountability",
                desc: "Dedicated contact supervision and structured quality check-ins.",
              },
            ].map((item) => (
              <div key={item.title} className="p-6 bg-white border border-pure-border">
                <h3 className="text-base font-bold text-pure-navy mb-2">{item.title}</h3>
                <p className="text-sm text-pure-slate leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SERVICE PROCESS */}
      <section className="py-20 bg-white border-b border-pure-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-pure-teal mb-2">
              How We Work
            </p>
            <h2 className="text-3xl font-bold text-pure-navy">
              A straightforward four-step onboarding process.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {purespaceProcess.map((p) => (
              <div key={p.step} className="pt-5 border-t-2 border-pure-teal">
                <span className="text-xs font-bold tracking-widest text-pure-teal block mb-3">
                  STEP {p.step}
                </span>
                <h3 className="text-lg font-bold text-pure-navy mb-2">{p.title}</h3>
                <p className="text-sm text-pure-slate leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SAMPLE TESTIMONIALS */}
      <section className="py-20 bg-pure-grey border-b border-pure-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-2.5 py-1 bg-pure-navy text-teal-300 text-[10px] font-bold uppercase tracking-widest mb-3">
            Sample Content · Concept Demo
          </span>
          <h2 className="text-3xl font-bold text-pure-navy mb-10">
            Client Feedback Placement
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {purespaceSampleTestimonials.map((t) => (
              <blockquote key={t.author} className="p-7 bg-white border border-pure-border">
                <p className="text-sm text-pure-slate leading-relaxed mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="border-t border-pure-grey pt-4">
                  <p className="text-sm font-bold text-pure-navy">{t.author}</p>
                  <p className="text-xs text-pure-slate">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. REQUEST A QUOTE */}
      <section id="quote" className="py-20 lg:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-pure-teal">
              Request a Quote
            </p>
            <h2 className="text-3xl font-bold text-pure-navy">
              Schedule a walkthrough or tailored quotation.
            </h2>
            <p className="text-sm text-pure-slate leading-relaxed">
              Select your service line and tell us about your facility. All contact details
              are placeholders for this concept demonstration.
            </p>
            <div className="space-y-3 pt-4 border-t border-pure-border text-sm">
              <a href={purespaceConfig.phoneHref} className="flex items-center gap-2 text-pure-navy font-semibold hover:text-pure-teal">
                <Phone className="w-4 h-4 text-pure-teal" aria-hidden="true" />
                <span>{purespaceConfig.phone} (Sample)</span>
              </a>
              <a href={`mailto:${purespaceConfig.email}`} className="flex items-center gap-2 text-pure-navy font-semibold hover:text-pure-teal break-all">
                <Mail className="w-4 h-4 text-pure-teal shrink-0" aria-hidden="true" />
                <span>{purespaceConfig.email}</span>
              </a>
            </div>
            <WhatsAppButton
              message="Hello PureSpace Facilities, I would like to request a cleaning or facilities quote."
              label="WhatsApp Enquiry"
              className="px-5 py-3 bg-pure-navy text-white text-sm font-semibold hover:bg-pure-teal"
              brandContext="PureSpace Facilities (Demo)"
            />
          </div>
          <div className="lg:col-span-8 p-6 sm:p-9 bg-pure-grey/60 border border-pure-border">
            <PureSpaceQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
