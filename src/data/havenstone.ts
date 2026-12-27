export const havenstoneConfig = {
  name: "Havenstone Realty",
  tagline: "Curated Residential & Commercial Real Estate",
  email: "advisors@havenstone-demo.example",
  phone: "+234 000 000 0000", // Placeholder demonstration number
  phoneHref: "tel:+2340000000000",
  locationNote: "Concept demonstration — all listings, prices, and agents are sample data.",
};

export interface HavenstoneAgent {
  id: string;
  name: string;
  title: string;
  focus: string;
  email: string;
  phone: string;
  bio: string;
  initials: string;
}

export const havenstoneAgents: HavenstoneAgent[] = [
  {
    id: "amara-okafor",
    name: "Amara Okafor",
    title: "Senior Residential Advisor (Sample Profile)",
    focus: "Luxury Villas & Waterfront Homes",
    email: "amara@havenstone-demo.example",
    phone: "+234 000 000 0101",
    bio: "Sample advisor profile demonstrating how agencies highlight residential market specialists, property categories, and direct contact pathways.",
    initials: "AO",
  },
  {
    id: "david-adebayo",
    name: "David Adebayo",
    title: "Private Leasing Specialist (Sample Profile)",
    focus: "Executive Penthouses & Apartments",
    email: "david@havenstone-demo.example",
    phone: "+234 000 000 0102",
    bio: "Sample advisor profile illustrating how leasing consultants can present focus neighborhoods and help corporate tenants schedule viewings.",
    initials: "DA",
  },
  {
    id: "claire-mensah",
    name: "Claire Mensah",
    title: "Commercial & Portfolio Advisor (Sample Profile)",
    focus: "Mixed-Use & Investment Properties",
    email: "claire@havenstone-demo.example",
    phone: "+234 000 000 0103",
    bio: "Sample advisor profile showcasing commercial property advisory positioning for investors and corporate occupiers.",
    initials: "CM",
  },
];

export interface HavenstoneProperty {
  slug: string;
  title: string;
  listingType: "Sale" | "Rent";
  propertyType: "Villa" | "Penthouse" | "Apartment" | "Commercial";
  location: string;
  areaLabel: string;
  price: number; // Numeric value for clean filtering (USD sample display or NGN-equivalent placeholder)
  priceLabel: string;
  bedrooms: number;
  bathrooms: number;
  sizeSqm: number;
  featured: boolean;
  summary: string;
  description: string;
  highlights: string[];
  images: { src: string; alt: string }[];
  agentId: string;
}

export const havenstoneProperties: HavenstoneProperty[] = [
  {
    slug: "crestview-travertine-villa",
    title: "Crestview Travertine Villa",
    listingType: "Sale",
    propertyType: "Villa",
    location: "Ikoyi",
    areaLabel: "Sample Listing · Ikoyi, Lagos",
    price: 1850000,
    priceLabel: "$1,850,000 (Sample)",
    bedrooms: 5,
    bathrooms: 6,
    sizeSqm: 620,
    featured: true,
    summary:
      "Architectural five-bedroom residence featuring travertine stone elevations, floor-to-ceiling glazing, and a serene private pool terrace.",
    description:
      "This sample listing demonstrates how a flagship residential property is presented with calm editorial hierarchy, architectural imagery, and direct private-viewing enquiries. Designed around open indoor-outdoor living, generous ceiling heights, and private guest accommodation.",
    highlights: [
      "Private infinity pool and landscaped courtyard",
      "Floor-to-ceiling double-glazed architectural windows",
      "Dedicated study, cinema lounge, and staff quarters",
      "Three-car covered driveway with solar-ready infrastructure",
      "Gated neighborhood access (illustrative spec)",
    ],
    images: [
      {
        src: "/images/havenstone/hero-villa.jpg",
        alt: "Crestview Travertine Villa twilight exterior and infinity pool",
      },
      {
        src: "/images/havenstone/penthouse-living.jpg",
        alt: "Sunlit living area with ivory linen seating and oak floors",
      },
    ],
    agentId: "amara-okafor",
  },
  {
    slug: "meridian-skyline-penthouse",
    title: "Meridian Skyline Penthouse",
    listingType: "Sale",
    propertyType: "Penthouse",
    location: "Victoria Island",
    areaLabel: "Sample Listing · Victoria Island, Lagos",
    price: 980000,
    priceLabel: "$980,000 (Sample)",
    bedrooms: 4,
    bathrooms: 4,
    sizeSqm: 410,
    featured: true,
    summary:
      "Sunlit full-floor penthouse offering panoramic city views, oak herringbone flooring, and bespoke brass architectural detailing.",
    description:
      "Sample penthouse listing crafted to show how interior-led photography, concise specifications, and advisor attribution elevate high-rise property marketing.",
    highlights: [
      "Expansive wraparound terrace with skyline views",
      "Herringbone oak flooring and custom millwork",
      "Private elevator lobby entry",
      "Two dedicated underground parking bays",
      "24-hour concierge and building backup power (illustrative spec)",
    ],
    images: [
      {
        src: "/images/havenstone/penthouse-living.jpg",
        alt: "Meridian Skyline Penthouse sunlit living room with skyline view",
      },
      {
        src: "/images/havenstone/hero-villa.jpg",
        alt: "Twilight architectural view representing the residence aesthetic",
      },
    ],
    agentId: "david-adebayo",
  },
  {
    slug: "courtyard-garden-residence",
    title: "Courtyard Garden Residence",
    listingType: "Rent",
    propertyType: "Villa",
    location: "Lekki Phase 1",
    areaLabel: "Sample Listing · Lekki Phase 1, Lagos",
    price: 65000,
    priceLabel: "$65,000 / yr (Sample)",
    bedrooms: 4,
    bathrooms: 5,
    sizeSqm: 380,
    featured: true,
    summary:
      "Refined detached residence combining serene private courtyard living with convenient access to business and dining districts.",
    description:
      "Illustrative annual rental listing demonstrating clear rent formatting, property metadata, and immediate viewing request integration.",
    highlights: [
      "Bright open-plan living and formal dining area",
      "En-suite bedrooms with built-in wardrobes",
      "Landscaped rear terrace suitable for entertaining",
      "Serviced estate utilities and security (illustrative spec)",
    ],
    images: [
      {
        src: "/images/havenstone/hero-villa.jpg",
        alt: "Courtyard Garden Residence exterior architectural preview",
      },
      {
        src: "/images/havenstone/penthouse-living.jpg",
        alt: "Courtyard Garden Residence interior lounge preview",
      },
    ],
    agentId: "amara-okafor",
  },
  {
    slug: "harbor-executive-apartment",
    title: "Harbor Executive Apartment",
    listingType: "Rent",
    propertyType: "Apartment",
    location: "Ikoyi",
    areaLabel: "Sample Listing · Ikoyi, Lagos",
    price: 38000,
    priceLabel: "$38,000 / yr (Sample)",
    bedrooms: 3,
    bathrooms: 3,
    sizeSqm: 225,
    featured: false,
    summary:
      "Calm, move-in-ready three-bedroom executive apartment tailored for corporate leases and discerning city residents.",
    description:
      "Sample apartment listing illustrating how rental properties communicate convenience, finishes, and direct advisor follow-up.",
    highlights: [
      "Sunlit corner living room with balcony access",
      "Fitted contemporary kitchen with integrated appliances",
      "Dedicated fitness room and residents' lounge",
      "Reliable estate power and water treatment (illustrative spec)",
    ],
    images: [
      {
        src: "/images/havenstone/penthouse-living.jpg",
        alt: "Harbor Executive Apartment living room interior",
      },
      {
        src: "/images/havenstone/hero-villa.jpg",
        alt: "Architectural exterior style preview",
      },
    ],
    agentId: "david-adebayo",
  },
  {
    slug: "maitama-diplomatic-villa",
    title: "Maitama Diplomatic Villa",
    listingType: "Sale",
    propertyType: "Villa",
    location: "Abuja",
    areaLabel: "Sample Listing · Maitama, Abuja",
    price: 1450000,
    priceLabel: "$1,450,000 (Sample)",
    bedrooms: 5,
    bathrooms: 5,
    sizeSqm: 540,
    featured: false,
    summary:
      "Quiet contemporary family residence positioned in an established residential enclave with expansive garden grounds.",
    description:
      "Illustrative Abuja sales listing showing multi-city filtering capability across location, budget, and property type.",
    highlights: [
      "Generous private garden and shaded outdoor veranda",
      "Separate guest chalet for visiting family or staff",
      "Solar-hybrid electrical provision",
      "High perimeter privacy with automated gate entry",
    ],
    images: [
      {
        src: "/images/havenstone/hero-villa.jpg",
        alt: "Maitama Diplomatic Villa exterior at dusk",
      },
      {
        src: "/images/havenstone/penthouse-living.jpg",
        alt: "Maitama Diplomatic Villa interior lounge",
      },
    ],
    agentId: "amara-okafor",
  },
  {
    slug: "atelier-commercial-suite",
    title: "Atelier Commercial Office Suite",
    listingType: "Rent",
    propertyType: "Commercial",
    location: "Victoria Island",
    areaLabel: "Sample Listing · Victoria Island, Lagos",
    price: 85000,
    priceLabel: "$85,000 / yr (Sample)",
    bedrooms: 0,
    bathrooms: 2,
    sizeSqm: 310,
    featured: false,
    summary:
      "Contemporary Grade-A commercial floor plate ideal for boutique consultancies, financial offices, or creative studios.",
    description:
      "Sample commercial listing showing how Havenstone accommodates office leasing alongside luxury residential portfolios.",
    highlights: [
      "Flexible open-plan layout with private boardroom zone",
      "Floor-to-ceiling natural light and acoustic glazing",
      "Reception concierge and elevator access",
      "Six allocated visitor and executive parking spaces",
    ],
    images: [
      {
        src: "/images/purespace/hero-lobby.jpg",
        alt: "Modern commercial office lobby representative of Atelier Commercial Suite",
      },
      {
        src: "/images/havenstone/penthouse-living.jpg",
        alt: "Contemporary executive meeting interior",
      },
    ],
    agentId: "claire-mensah",
  },
];

export function getPropertyBySlug(slug: string): HavenstoneProperty | undefined {
  return havenstoneProperties.find((p) => p.slug === slug);
}

export function getAgentById(id: string): HavenstoneAgent | undefined {
  return havenstoneAgents.find((a) => a.id === id);
}

export const havenstoneSampleTestimonials = [
  {
    quote:
      "This is sample testimonial copy demonstrating how a property buyer can describe clear communication, curated viewings, and smooth negotiation support.",
    author: "Sample Private Buyer",
    role: "Illustrative Residential Sales Review",
  },
  {
    quote:
      "This is sample testimonial copy illustrating how an executive tenant can praise responsive advisors and well-presented property documentation.",
    author: "Sample Corporate Tenant",
    role: "Illustrative Leasing Review",
  },
  {
    quote:
      "This is sample testimonial copy showing how a landlord might speak about professional tenant vetting and attentive property management.",
    author: "Sample Property Owner",
    role: "Illustrative Management Review",
  },
];
