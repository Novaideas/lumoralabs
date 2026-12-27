import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, BedDouble, Bath, Maximize2, Check, Mail, Phone } from "lucide-react";
import {
  havenstoneProperties,
  getPropertyBySlug,
  getAgentById,
} from "@/data/havenstone";
import { PropertyGallery } from "@/components/havenstone/PropertyGallery";
import { PropertyEnquiryForm } from "@/components/havenstone/PropertyEnquiryForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export function generateStaticParams() {
  return havenstoneProperties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: `${property.title} — Havenstone Realty (Concept Demo)`,
    description: property.summary,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const agent = getAgentById(property.agentId);

  return (
    <section className="py-12 lg:py-16 bg-haven-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/demos/havenstone/properties"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-haven-muted hover:text-haven-gold-dark mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Properties</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-haven-charcoal text-haven-ivory text-[10px] font-semibold uppercase tracking-[0.18em]">
                  For {property.listingType}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-haven-gold-dark">
                  {property.propertyType}
                </span>
              </div>
              <h1 className="font-luxury text-3xl sm:text-5xl text-haven-charcoal mb-3">
                {property.title}
              </h1>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="inline-flex items-center gap-1.5 text-sm text-haven-muted">
                  <MapPin className="w-4 h-4 text-haven-gold" aria-hidden="true" />
                  <span>{property.areaLabel}</span>
                </p>
                <p className="text-xl font-semibold text-haven-gold-dark">
                  {property.priceLabel}
                </p>
              </div>
            </div>

            <PropertyGallery images={property.images} />

            {/* Key Specs */}
            <div className="grid grid-cols-3 gap-4 p-5 bg-white border border-haven-border text-sm">
              <div className="flex items-center gap-2.5">
                <BedDouble className="w-4 h-4 text-haven-gold-dark" aria-hidden="true" />
                <span>{property.bedrooms > 0 ? `${property.bedrooms} Bedrooms` : "Commercial"}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Bath className="w-4 h-4 text-haven-gold-dark" aria-hidden="true" />
                <span>{property.bathrooms} Bathrooms</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Maximize2 className="w-4 h-4 text-haven-gold-dark" aria-hidden="true" />
                <span>{property.sizeSqm} sqm</span>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-luxury text-2xl text-haven-charcoal">Overview</h2>
              <p className="text-sm sm:text-base leading-relaxed text-haven-muted">
                {property.description}
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-haven-border">
              <h2 className="font-luxury text-2xl text-haven-charcoal">Key Highlights</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-haven-charcoal/85">
                    <Check className="w-4 h-4 text-haven-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sidebar: Agent + Enquiry Form */}
          <aside className="lg:col-span-4 space-y-6">
            {agent && (
              <div className="p-6 bg-white border border-haven-border space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-haven-stone border border-haven-gold/40 flex items-center justify-center font-luxury text-base text-haven-charcoal shrink-0">
                    {agent.initials}
                  </div>
                  <div>
                    <p className="font-luxury text-lg text-haven-charcoal leading-tight">
                      {agent.name}
                    </p>
                    <p className="text-[11px] text-haven-muted">{agent.title}</p>
                  </div>
                </div>
                <div className="space-y-2 text-xs text-haven-charcoal/80 pt-3 border-t border-haven-border">
                  <a href={`tel:${agent.phone}`} className="flex items-center gap-2 hover:text-haven-gold-dark">
                    <Phone className="w-3.5 h-3.5 text-haven-gold-dark" aria-hidden="true" />
                    <span>{agent.phone} (Sample)</span>
                  </a>
                  <a href={`mailto:${agent.email}`} className="flex items-center gap-2 hover:text-haven-gold-dark break-all">
                    <Mail className="w-3.5 h-3.5 text-haven-gold-dark shrink-0" aria-hidden="true" />
                    <span>{agent.email}</span>
                  </a>
                </div>
                <WhatsAppButton
                  message={`Hello, I am interested in ${property.title} (${property.priceLabel}).`}
                  label="WhatsApp About Property"
                  className="w-full px-4 py-2.5 bg-haven-stone border border-haven-border text-haven-charcoal text-xs font-semibold uppercase tracking-wider hover:border-haven-gold"
                  brandContext="Havenstone Realty (Demo)"
                />
              </div>
            )}

            <div className="p-6 bg-white border border-haven-border">
              <h2 className="font-luxury text-xl text-haven-charcoal mb-4">
                Arrange a Private Viewing
              </h2>
              <PropertyEnquiryForm propertyTitle={property.title} />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
