export const solvantaConfig = {
  name: "Solvanta Energy",
  tagline: "Engineered Solar Power & Electrical Systems",
  email: "enquiries@solvanta-demo.example",
  phone: "+234 000 000 0000", // Placeholder demonstration number
  phoneHref: "tel:+2340000000000",
  locationNote: "Concept demonstration — contact details are placeholders.",
};

export interface SolvantaService {
  id: string;
  category: "Residential" | "Commercial" | "Electrical";
  title: string;
  summary: string;
  features: string[];
  iconName: "Sun" | "BatteryCharging" | "Building2" | "Zap" | "ShieldCheck" | "Wrench";
}

export const solvantaServices: SolvantaService[] = [
  {
    id: "residential-solar",
    category: "Residential",
    title: "Residential Hybrid Solar Systems",
    summary:
      "Quiet, automatic solar and lithium battery systems sized to keep homes powered day and night without generator noise or fuel anxiety.",
    features: [
      "Custom load audit and roof shading assessment",
      "Tier-1 monocrystalline solar array installation",
      "Seamless automatic grid, solar, and inverter changeover",
      "Clean conduit routing and labelled protection boards",
    ],
    iconName: "Sun",
  },
  {
    id: "battery-backup",
    category: "Residential",
    title: "Lithium Battery & Inverter Upgrades",
    summary:
      "Modernize aging lead-acid inverter setups with compact, longer-lasting lithium storage engineered for deep daily cycling.",
    features: [
      "Safe removal and replacement of legacy battery banks",
      "High-efficiency hybrid inverter integration",
      "Integrated surge, breaker, and earthing protection",
      "User walkthrough and basic monitoring setup",
    ],
    iconName: "BatteryCharging",
  },
  {
    id: "commercial-solar",
    category: "Commercial",
    title: "Commercial & Industrial Rooftop Solar",
    summary:
      "Scalable daytime photovoltaic installations engineered for offices, schools, clinics, warehouses, and retail plazas seeking lower diesel spend.",
    features: [
      "Structural rooftop compatibility inspection",
      "Three-phase commercial inverter synchronization",
      "Phased installation minimizing operational downtime",
      "Clear commissioning and maintenance schedule",
    ],
    iconName: "Building2",
  },
  {
    id: "electrical-wiring",
    category: "Electrical",
    title: "Electrical Installation & Distribution",
    summary:
      "Standards-led electrical wiring, distribution board fabrication, and earthing for new builds, renovations, and commercial fit-outs.",
    features: [
      "Main and sub-distribution panel assembly",
      "Load balancing across single- and three-phase circuits",
      "Lightning protection and proper earth rod testing",
      "Neat architectural cable management",
    ],
    iconName: "Zap",
  },
  {
    id: "energy-audits",
    category: "Commercial",
    title: "Energy Audits & System Sizing",
    summary:
      "Before recommending hardware, we measure real consumption patterns so every kW of capacity matches how your facility actually operates.",
    features: [
      "Peak load and daytime versus night usage profiling",
      "Generator fuel-offset scenario planning",
      "Clear written bill of quantities with no guesswork",
      "Expansion planning for future equipment",
    ],
    iconName: "ShieldCheck",
  },
  {
    id: "maintenance",
    category: "Electrical",
    title: "Preventive Maintenance & Diagnostics",
    summary:
      "Scheduled inspections, panel cleaning, thermal checks, and inverter fault diagnostics to protect your energy investment over the long term.",
    features: [
      "Scheduled array surface cleaning and clamp checks",
      "Breaker, fuse, and cable termination inspection",
      "Battery health and firmware review",
      "Fault troubleshooting for existing third-party systems",
    ],
    iconName: "Wrench",
  },
];

export interface SolvantaProject {
  id: string;
  title: string;
  sector: "Residential" | "Commercial" | "Industrial";
  capacityLabel: string;
  locationLabel: string;
  image: string;
  imageAlt: string;
  summary: string;
}

export const solvantaProjects: SolvantaProject[] = [
  {
    id: "lekki-office-array",
    title: "Commercial Office Rooftop Array",
    sector: "Commercial",
    capacityLabel: "Sample Spec: 40 kWp Grid-Interactive",
    locationLabel: "Illustrative Location: Lagos",
    image: "/images/solvanta/hero-solar.jpg",
    imageAlt: "Modern commercial building rooftop lined with dark monocrystalline solar panels",
    summary:
      "Sample concept installation demonstrating how commercial solar projects are presented with clear scope, sector tagging, and technical framing.",
  },
  {
    id: "family-villa-hybrid",
    title: "Detached Residence Hybrid Solar",
    sector: "Residential",
    capacityLabel: "Sample Spec: 10 kVA / 20 kWh Lithium",
    locationLabel: "Illustrative Location: Abuja",
    image: "/images/solvanta/residential-solar.jpg",
    imageAlt: "Contemporary white residential home with sleek flush-mounted roof solar panels",
    summary:
      "Sample residential project highlighting architectural flush mounting, clean roofline aesthetics, and silent automated backup power.",
  },
  {
    id: "commercial-roof-overview",
    title: "Enterprise Energy Continuity System",
    sector: "Industrial",
    capacityLabel: "Sample Spec: 85 kWp Commercial Array",
    locationLabel: "Illustrative Location: Port Harcourt",
    image: "/images/solvanta/hero-solar.jpg",
    imageAlt: "Clean geometric solar array installed on a commercial flat roof at dusk",
    summary:
      "Illustrative industrial case demonstrating phased installation messaging for warehouses, clinics, and commercial facilities.",
  },
  {
    id: "estate-backup-suite",
    title: "Executive Duplex Energy Retrofit",
    sector: "Residential",
    capacityLabel: "Sample Spec: 8 kVA Hybrid Upgrade",
    locationLabel: "Illustrative Location: Ikoyi",
    image: "/images/solvanta/residential-solar.jpg",
    imageAlt: "Modern slate roof residence equipped with integrated black solar panels",
    summary:
      "Sample retrofit entry showing how homeowners can review clean residential work before requesting a site inspection.",
  },
];

export const solvantaSampleTestimonials = [
  {
    quote:
      "This is sample testimonial copy showing how a residential homeowner review can reinforce punctual installation, tidy wiring, and clear handover training.",
    author: "Sample Homeowner Profile",
    role: "Illustrative Residential Review",
  },
  {
    quote:
      "This is sample testimonial copy illustrating how a commercial facilities manager can describe smooth installation scheduling and dependable daytime power support.",
    author: "Sample Operations Manager",
    role: "Illustrative Commercial Review",
  },
  {
    quote:
      "This is sample testimonial copy demonstrating how an architect or property developer might highlight technical professionalism and safety compliance.",
    author: "Sample Project Lead",
    role: "Illustrative Partner Review",
  },
];

export const solvantaWhyChoose = [
  {
    title: "Load-First Engineering",
    description:
      "Every proposal begins with an actual load review—never oversized packages or guesswork hardware recommendations.",
  },
  {
    title: "Neat, Safe Workmanship",
    description:
      "Labelled distribution boards, proper earthing, surge protection, and architectural conduit routing built to last.",
  },
  {
    title: "Transparent Scope & Handover",
    description:
      "Clear written quotations, defined warranty documentation, and practical system orientation upon commissioning.",
  },
  {
    title: "Ongoing Technical Support",
    description:
      "Responsive diagnostics and preventive maintenance guidance long after installation day is complete.",
  },
];
