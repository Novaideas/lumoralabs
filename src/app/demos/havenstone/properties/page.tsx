import type { Metadata } from "next";
import { PropertyCatalogClient } from "@/components/havenstone/PropertySearch";

export const metadata: Metadata = {
  title: "Properties — Havenstone Realty (Concept Demo)",
  description: "Search and filter sample residential and commercial properties.",
};

export default async function HavenstonePropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const initialListingType =
    type === "Sale" || type === "Rent" ? type : "All";

  return (
    <>
      <section className="bg-haven-charcoal text-haven-ivory py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-haven-gold mb-3">
            Portfolio Listings · Sample Data
          </p>
          <h1 className="font-luxury text-4xl sm:text-5xl mb-3">
            Available Properties
          </h1>
          <p className="text-sm text-haven-ivory/70 max-w-2xl">
            Filter sample listings by neighborhood, sale or rental status, property type, and
            price range.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-haven-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PropertyCatalogClient initialListingType={initialListingType} />
        </div>
      </section>
    </>
  );
}
