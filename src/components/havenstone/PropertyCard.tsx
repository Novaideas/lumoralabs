import Link from "next/link";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Maximize2 } from "lucide-react";
import type { HavenstoneProperty } from "@/data/havenstone";

export function PropertyCard({ property }: { property: HavenstoneProperty }) {
  return (
    <article className="group bg-white border border-haven-border flex flex-col overflow-hidden hover:border-haven-gold transition-colors">
      <Link href={`/demos/havenstone/properties/${property.slug}`} className="block relative aspect-[4/3] w-full overflow-hidden bg-haven-stone">
        <Image
          src={property.images[0].src}
          alt={property.images[0].alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 px-3 py-1 bg-haven-charcoal/90 text-haven-ivory text-[10px] font-semibold uppercase tracking-[0.18em]">
          For {property.listingType}
        </span>
      </Link>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-1.5 text-xs text-haven-muted mb-2">
          <MapPin className="w-3.5 h-3.5 text-haven-gold shrink-0" aria-hidden="true" />
          <span className="truncate">{property.areaLabel}</span>
        </div>

        <Link href={`/demos/havenstone/properties/${property.slug}`}>
          <h3 className="font-luxury text-xl font-medium text-haven-charcoal group-hover:text-haven-gold-dark transition-colors mb-1.5">
            {property.title}
          </h3>
        </Link>

        <p className="text-sm font-semibold text-haven-gold-dark mb-4">
          {property.priceLabel}
        </p>

        <div className="flex items-center gap-4 text-xs text-haven-muted pt-4 mt-auto border-t border-haven-border">
          {property.bedrooms > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="w-3.5 h-3.5" aria-hidden="true" />
              {property.bedrooms} Beds
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5" aria-hidden="true" />
            {property.bathrooms} Baths
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            {property.sizeSqm} sqm
          </span>
        </div>
      </div>
    </article>
  );
}
