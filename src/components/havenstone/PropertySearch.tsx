"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { havenstoneProperties } from "@/data/havenstone";
import { PropertyCard } from "./PropertyCard";

export function PropertyCatalogClient({
  initialListingType = "All",
}: {
  initialListingType?: string;
}) {
  const [locationQuery, setLocationQuery] = useState("");
  const [listingType, setListingType] = useState(initialListingType);
  const [propertyType, setPropertyType] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  const filtered = useMemo(() => {
    return havenstoneProperties.filter((p) => {
      const q = locationQuery.trim().toLowerCase();
      const matchesLoc =
        !q ||
        p.location.toLowerCase().includes(q) ||
        p.areaLabel.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q);
      const matchesListing = listingType === "All" || p.listingType === listingType;
      const matchesType = propertyType === "All" || p.propertyType === propertyType;

      let matchesPrice = true;
      if (priceRange === "under-100k") matchesPrice = p.price < 100000;
      else if (priceRange === "100k-1m") matchesPrice = p.price >= 100000 && p.price <= 1000000;
      else if (priceRange === "over-1m") matchesPrice = p.price > 1000000;

      return matchesLoc && matchesListing && matchesType && matchesPrice;
    });
  }, [locationQuery, listingType, propertyType, priceRange]);

  const inputCls =
    "w-full bg-white border border-haven-border px-3.5 py-2.5 text-sm text-haven-charcoal focus:border-haven-gold focus:outline-none";

  return (
    <div>
      {/* Filter Bar */}
      <div className="p-5 sm:p-6 bg-haven-stone border border-haven-border mb-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-haven-charcoal mb-4">
          <SlidersHorizontal className="w-3.5 h-3.5 text-haven-gold-dark" aria-hidden="true" />
          <span>Search &amp; Filter Properties (Sample Data)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <label htmlFor="hs-loc" className="sr-only">
              Search by location
            </label>
            <Search className="w-4 h-4 text-haven-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              id="hs-loc"
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Location (Ikoyi, Abuja...)"
              className={`${inputCls} pl-9`}
            />
          </div>

          <div>
            <label htmlFor="hs-listing" className="sr-only">
              Listing type
            </label>
            <select
              id="hs-listing"
              value={listingType}
              onChange={(e) => setListingType(e.target.value)}
              className={inputCls}
            >
              <option value="All">Buy &amp; Rent (All)</option>
              <option value="Sale">For Sale</option>
              <option value="Rent">For Rent</option>
            </select>
          </div>

          <div>
            <label htmlFor="hs-prop-type" className="sr-only">
              Property type
            </label>
            <select
              id="hs-prop-type"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className={inputCls}
            >
              <option value="All">All Property Types</option>
              <option value="Villa">Villa</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Apartment">Apartment</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>

          <div>
            <label htmlFor="hs-price" className="sr-only">
              Price range
            </label>
            <select
              id="hs-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className={inputCls}
            >
              <option value="All">Any Price Range</option>
              <option value="under-100k">Under $100,000 (Rentals)</option>
              <option value="100k-1m">$100,000 – $1,000,000</option>
              <option value="over-1m">Over $1,000,000</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-haven-muted">
          <span>
            Showing <strong className="text-haven-charcoal">{filtered.length}</strong> of{" "}
            {havenstoneProperties.length} sample listings
          </span>
          {(locationQuery || listingType !== "All" || propertyType !== "All" || priceRange !== "All") && (
            <button
              type="button"
              onClick={() => {
                setLocationQuery("");
                setListingType("All");
                setPropertyType("All");
                setPriceRange("All");
              }}
              className="text-haven-gold-dark font-semibold underline underline-offset-4 cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center border border-haven-border bg-white">
          <p className="font-luxury text-2xl text-haven-charcoal mb-2">
            No matching sample listings
          </p>
          <p className="text-sm text-haven-muted">
            Try clearing one of your filters or searching another neighborhood.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
