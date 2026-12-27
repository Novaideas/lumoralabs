export const purespaceConfig = {
  name: "PureSpace Facilities",
  tagline: "Commercial Cleaning & Integrated Facilities Management",
  email: "contracts@purespace-demo.example",
  phone: "+234 000 000 0000", // Placeholder demonstration number
  phoneHref: "tel:+2340000000000",
  locationNote: "Concept demonstration — contact details are placeholders.",
};

export interface PureSpaceService {
  id: string;
  title: string;
  shortTitle: string;
  iconName: "Home" | "Building2" | "Factory" | "ClipboardCheck";
  summary: string;
  included: string[];
  idealFor: string;
}

export const purespaceServices: PureSpaceService[] = [
  {
    id: "residential",
    title: "Residential Cleaning",
    shortTitle: "Residential",
    iconName: "Home",
    summary:
      "Detailed deep cleaning, move-in/move-out preparation, and scheduled home care delivered with discreet, trained personnel and safe products.",
    included: [
      "Kitchens, bathrooms, and high-touch surface sanitization",
      "Floor scrubbing, vacuuming, and upholstery care",
      "Interior glass, window tracks, and fixture detailing",
      "Post-renovation dust and residue removal",
    ],
    idealFor: "Apartments, detached family homes, serviced estates, and property handovers.",
  },
  {
    id: "commercial",
    title: "Commercial Office Cleaning",
    shortTitle: "Commercial Office",
    iconName: "Building2",
    summary:
      "Consistent daily or after-hours janitorial contracts engineered to keep reception lobbies, boardrooms, workstations, and washrooms spotless.",
    included: [
      "Scheduled reception, desk, and glass partition cleaning",
      "Restroom sanitization and consumable restocking checklists",
      "Breakroom and shared kitchen hygiene care",
      "Waste segregation and discreet after-hours service windows",
    ],
    idealFor: "Corporate headquarters, banks, co-working spaces, clinics, and retail offices.",
  },
  {
    id: "industrial",
    title: "Industrial Cleaning",
    shortTitle: "Industrial",
    iconName: "Factory",
    summary:
      "Heavy-duty floor care, high-level dusting, and scheduled facility sanitation tailored around safety protocols and operational continuity.",
    included: [
      "Mechanized warehouse floor scrubbing and degreasing",
      "High-bay beam, duct, and ledge dust clearing",
      "Loading dock and perimeter walkway upkeep",
      "Safety-conscious scheduling around active shifts",
    ],
    idealFor: "Warehouses, logistics hubs, light manufacturing floors, and distribution centers.",
  },
  {
    id: "facilities",
    title: "Facilities Management",
    shortTitle: "Facilities Management",
    iconName: "ClipboardCheck",
    summary:
      "Integrated day-to-day upkeep combining cleaning supervision, consumable inventory, minor preventive checks, and single-point vendor reporting.",
    included: [
      "Dedicated on-site supervisors and digital inspection checklists",
      "Preventive exterior, lobby, and common-area upkeep",
      "Vendor coordination for pest control and waste handling",
      "Clear monthly quality review notes for facility leads",
    ],
    idealFor: "Multi-tenant office towers, residential estates, schools, and corporate campuses.",
  },
];

export const purespaceIndustries = [
  {
    name: "Corporate Offices & Headquarters",
    detail:
      "Daily reception presentation, conference room resets, glass care, and discreet after-hours schedules that keep teams productive.",
  },
  {
    name: "Residential Estates & Property Managers",
    detail:
      "Common-area upkeep, lobby polishing, and move-in deep cleans that preserve property value and tenant satisfaction.",
  },
  {
    name: "Healthcare & Wellness Clinics",
    detail:
      "Disciplined hygiene checklists focusing on high-touch surfaces, waiting areas, and odor-neutral sanitation products.",
  },
  {
    name: "Retail Spaces & Showrooms",
    detail:
      "Spotless floors, entrance glass, and fitting-area presentation designed to welcome customers before opening hours.",
  },
  {
    name: "Warehouses & Logistics Facilities",
    detail:
      "Scheduled mechanized floor scrubbing, loading bay care, and dust management coordinated around active dispatch operations.",
  },
  {
    name: "Educational & Training Campuses",
    detail:
      "Reliable classroom, corridor, and restroom hygiene plans scheduled around term calendars and peak footfall.",
  },
];

export const purespaceProcess = [
  {
    step: "01",
    title: "Site Walkthrough",
    description:
      "We assess floor area, surface materials, foot traffic, and operational hours so the scope reflects your real facility.",
  },
  {
    step: "02",
    title: "Tailored Cleaning Plan",
    description:
      "You receive a clear checklist of tasks, service frequency, staffing allocation, and transparent written quotation.",
  },
  {
    step: "03",
    title: "Consistent Execution",
    description:
      "Trained teams arrive on schedule with clearly defined checklists, appropriate equipment, and supervisor oversight.",
  },
  {
    step: "04",
    title: "Quality Review",
    description:
      "Regular check-ins ensure standards stay consistently high and adapt cleanly as your workspace evolves.",
  },
];

export const purespaceSampleTestimonials = [
  {
    quote:
      "This is sample testimonial copy illustrating how an office administrator can highlight punctual morning readiness and consistently spotless glass lobbies.",
    author: "Sample Office Administrator",
    role: "Illustrative Corporate Contract Review",
  },
  {
    quote:
      "This is sample testimonial copy demonstrating how an estate manager might describe reliable common-area care and responsive supervision.",
    author: "Sample Estate Manager",
    role: "Illustrative Facilities Review",
  },
  {
    quote:
      "This is sample testimonial copy showing how a homeowner could review thorough post-renovation detailing and respectful on-site staff.",
    author: "Sample Homeowner",
    role: "Illustrative Residential Review",
  },
];
