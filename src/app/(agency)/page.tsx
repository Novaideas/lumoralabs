import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  RefreshCw,
  Target,
  Workflow,
  Share2,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    id: "website-development",
    title: "Business Website Development",
    summary:
      "Fast, mobile-ready websites structured to build credibility and turn visitors into direct enquiries.",
    icon: Globe,
  },
  {
    id: "website-redesign",
    title: "Website Redesign & Optimization",
    summary:
      "Modernize dated sites with clearer messaging, cleaner layouts, and stronger conversion paths.",
    icon: RefreshCw,
  },
  {
    id: "landing-pages",
    title: "Landing Pages & Lead Generation",
    summary:
      "Focused campaign pages built around a single offer to capture qualified quote requests.",
    icon: Target,
  },
  {
    id: "automation-crm",
    title: "Business Automation & CRM",
    summary:
      "Connect enquiry forms to email, WhatsApp, and CRM workflows so no lead slips through.",
    icon: Workflow,
  },
  {
    id: "social-media",
    title: "Social Media Management",
    summary:
      "Consistent brand presence and visual storytelling that reinforce trust before prospects enquire.",
    icon: Share2,
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Content",
    summary:
      "Targeted campaigns and clear content assets designed to attract the right commercial buyers.",
    icon: TrendingUp,
  },
];

const industries = [
  {
    id: "solar-electrical",
    title: "Solar & Electrical Installers",
    subtitle: "Residential backup & commercial power",
    summary:
      "Showcase completed installations, explain system sizing clearly, and capture qualified site-assessment requests.",
  },
  {
    id: "real-estate",
    title: "Real Estate Agencies",
    subtitle: "Residential sales, rentals & advisory",
    summary:
      "Present listings with editorial polish, highlight neighborhood trust, and route serious buyers to private viewings.",
  },
  {
    id: "commercial-cleaning",
    title: "Commercial Cleaning & Facilities",
    subtitle: "Offices, estates & industrial sites",
    summary:
      "Communicate operational reliability, outline service scopes cleanly, and convert facility managers into contract enquiries.",
  },
];

const aboutDisciplines = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Fast, responsive websites engineered with clean architecture that stays easy to maintain and scale.",
  },
  {
    number: "02",
    title: "Creative Design",
    description:
      "Calm typography, clear hierarchy, and visual direction matched to the trust signals of your market.",
  },
  {
    number: "03",
    title: "Digital Strategy",
    description:
      "Focused positioning and user journeys built around how real customers evaluate and contact you.",
  },
  {
    number: "04",
    title: "Automation & Acquisition",
    description:
      "Structured enquiry forms and lead flows that turn attention into qualified conversations.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-lumora-cream pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-lumora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 mb-5">
                <span className="w-5 h-[2px] bg-lumora-orange" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-lumora-charcoal">
                  Digital Agency · Nigeria &amp; International
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-lumora-charcoal mb-5">
                Websites &amp; Enquiry Systems Built to{" "}
                <span className="text-lumora-orange">Win Client Trust.</span>
              </h1>

              <p className="text-[15px] sm:text-base leading-[1.7] text-lumora-ink/80 max-w-lg mb-8">
                We partner with service-led businesses—across solar energy, real estate,
                and commercial services—to replace generic sites with clear positioning and
                consistent client enquiries.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-lumora-charcoal text-lumora-charcoal text-sm font-semibold hover:bg-lumora-charcoal hover:text-white transition-colors"
                >
                  <span>Selected Work</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-lumora-border bg-white shadow-[0_20px_50px_-24px_rgba(20,20,20,0.16)]">
                <Image
                  src="/images/agency/hero-composition.jpg"
                  alt="LumoraLabs digital agency studio composition showing dark aluminum laptop and tablet with clean modern web layouts and analytics dashboards"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-lumora-muted border-t border-lumora-border pt-3">
                <span className="font-medium text-lumora-charcoal">
                  Websites · Lead Generation · Automation
                </span>
                <span>Built for clarity, trust &amp; enquiries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="py-16 lg:py-20 bg-lumora-surface border-b border-lumora-border scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lumora-orange mb-2.5">
                Services
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-lumora-charcoal leading-[1.15]">
                Practical digital capabilities focused on growth.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-lumora-charcoal hover:text-lumora-orange transition-colors shrink-0"
            >
              <span>Selected Work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-lumora-border">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="p-7 border-r border-b border-lumora-border bg-lumora-surface hover:bg-white transition-colors flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-9 h-9 bg-lumora-orange-soft text-lumora-orange flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tracking-wider text-lumora-muted/70">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-lumora-charcoal mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-[1.65] text-lumora-ink/75">
                      {service.summary}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-lumora-charcoal hover:text-lumora-orange transition-colors w-fit"
                  >
                    <span>Discuss this service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES SECTION */}
      <section
        id="industries"
        className="py-16 lg:py-20 bg-lumora-charcoal text-lumora-cream scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lumora-orange mb-2.5">
                Industries
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-white leading-[1.15]">
                Tailored for service businesses where trust drives every enquiry.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-lumora-cream hover:text-lumora-orange transition-colors shrink-0"
            >
              <span>Selected Work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-white/15 border-t border-b border-white/15">
            {industries.map((industry, idx) => (
              <div
                key={industry.id}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center"
              >
                <div className="lg:col-span-1 text-xs font-bold text-lumora-orange">
                  0{idx + 1}
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-lg font-bold text-white mb-1">{industry.title}</h3>
                  <p className="text-xs text-lumora-cream/65">{industry.subtitle}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-[1.65] text-lumora-cream/80">
                    {industry.summary}
                  </p>
                </div>
                <div className="lg:col-span-2 flex lg:justify-end">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors shrink-0"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section
        id="about"
        className="py-16 lg:py-20 bg-white border-b border-lumora-border scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lumora-orange mb-2.5">
                About Us
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-lumora-charcoal leading-[1.15] mb-4">
                One focused studio for strategy, design, and engineering.
              </h2>
              <p className="text-sm leading-[1.7] text-lumora-ink/80 mb-6">
                LumoraLabs works with growing businesses in Nigeria and internationally that
                want more than a brochure site—combining clear positioning, calm design, and
                dependable engineering to support real sales conversations.
              </p>
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-lumora-border">
                <Image
                  src="/images/agency/studio-strategy.jpg"
                  alt="LumoraLabs minimalist creative workspace with timber table, wireframes, and orange accent notebook"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-lumora-border border-t border-b border-lumora-border">
              {aboutDisciplines.map((item) => (
                <div key={item.number} className="py-5 flex gap-5 items-start">
                  <span className="text-xs font-extrabold text-lumora-orange shrink-0 mt-1">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-lumora-charcoal mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-[1.65] text-lumora-ink/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 lg:py-20 bg-lumora-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lumora-orange mb-3">
            Start a Conversation
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.025em] leading-[1.15] mb-5">
            Ready to Build Something That Moves Your Business Forward?
          </h2>
          <p className="text-sm sm:text-[15px] leading-[1.7] text-lumora-cream/75 max-w-xl mx-auto mb-8">
            Share your goals, target market, and timeline—whether you need a new website, a
            focused redesign, or a lead generation system.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-lumora-orange text-white text-sm font-semibold hover:bg-lumora-orange-dark transition-colors"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
