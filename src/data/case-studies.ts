export interface CaseStudy {
  slug: string;
  projectName: string;
  industry: string;
  tagline: string;
  demoHref: string;
  heroImage: string;
  heroImageAlt: string;
  previewSecondaryImage: string;
  previewSecondaryAlt: string;
  palette: {
    name: string;
    hex: string;
  }[];
  overview: string;
  businessChallenge: string;
  objectives: string[];
  digitalStrategy: string;
  designDirection: string;
  featuresDeveloped: string[];
  technologiesUsed: string[];
  intendedOutcomes: string[];
  servicesDemonstrated: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "solvanta-energy",
    projectName: "Solvanta Energy",
    industry: "Solar & Electrical Installation",
    tagline:
      "A technical, trustworthy digital platform designed to turn residential and commercial energy interest into structured site-assessment requests.",
    demoHref: "/demos/solvanta",
    heroImage: "/images/solvanta/hero-solar.jpg",
    heroImageAlt: "Solvanta Energy rooftop commercial solar installation",
    previewSecondaryImage: "/images/solvanta/residential-solar.jpg",
    previewSecondaryAlt: "Solvanta Energy residential solar panel home installation",
    palette: [
      { name: "Deep Navy", hex: "#0B192C" },
      { name: "Slate Blue", hex: "#152A45" },
      { name: "Clean White", hex: "#FFFFFF" },
      { name: "Controlled Lime", hex: "#65D42E" },
    ],
    overview:
      "Solvanta Energy is a conceptual demonstration built by LumoraLabs to showcase how solar energy and electrical installation companies can present technical competence online and capture better-qualified quotation requests. This is a concept project, not a commissioned commercial engagement.",
    businessChallenge:
      "Solar and electrical contractors often rely heavily on word-of-mouth and informal messaging apps. Prospective homeowners and facility managers face difficulty comparing residential versus commercial capabilities, reviewing installation standards, or submitting enough project detail to receive an accurate preliminary quotation.",
    objectives: [
      "Communicate engineering discipline and reliability within the first scroll.",
      "Clearly separate residential backup systems, commercial rooftop arrays, and electrical services.",
      "Organize installation examples in a clean, scannable project gallery.",
      "Capture structured quotation details (property type, location, service required, and scope) via a validated form.",
      "Provide responsive mobile access with direct telephone, email, and WhatsApp enquiry options.",
    ],
    digitalStrategy:
      "Rather than leading with vague environmental slogans, the site positions Solvanta around energy continuity, installation safety, and clear scoping. Every service section leads directly to the quotation request flow so serious prospects can share their site requirements in under two minutes.",
    designDirection:
      "Built on a deep navy architectural foundation with crisp white content surfaces and a controlled lime accent strictly reserved for key actions and energy status cues. Typography uses Space Grotesk for sharp technical clarity.",
    featuresDeveloped: [
      "Five-page standalone site architecture (Home, About, Services, Projects, Contact)",
      "Residential and commercial solution comparison sections",
      "Categorized solar and electrical installation showcase gallery",
      "Validated quotation request form requesting name, email, phone, location, property type, service, and description",
      "Clearly labeled sample testimonials demonstrating social-proof placement",
      "Configurable WhatsApp enquiry button alongside clickable email and telephone links",
      "Responsive mobile navigation and accessible focus states",
    ],
    technologiesUsed: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS v4",
      "Lucide Icons",
      "Space Grotesk Typography",
    ],
    intendedOutcomes: [
      "Stronger first impression when competing for commercial and estate-level solar contracts.",
      "Better-qualified incoming enquiries because prospects specify property type and scope upfront.",
      "Reduced back-and-forth during initial consultations.",
      "Clear visual distinction compared to generic contractor websites.",
    ],
    servicesDemonstrated: [
      "Business Website Development",
      "Landing Pages & Lead Generation",
      "Industry Positioning",
      "Validated Form Workflows",
    ],
  },
  {
    slug: "havenstone-realty",
    projectName: "Havenstone Realty",
    industry: "Real Estate & Property Management",
    tagline:
      "An editorial property platform crafted to elevate residential sales, rentals, and commercial listings with intuitive search and viewing enquiries.",
    demoHref: "/demos/havenstone",
    heroImage: "/images/havenstone/hero-villa.jpg",
    heroImageAlt: "Havenstone Realty luxury contemporary villa at twilight",
    previewSecondaryImage: "/images/havenstone/penthouse-living.jpg",
    previewSecondaryAlt: "Havenstone Realty sunlit luxury penthouse interior",
    palette: [
      { name: "Warm Ivory", hex: "#FAF8F4" },
      { name: "Soft Stone", hex: "#F0EBE2" },
      { name: "Charcoal", hex: "#1B1B1B" },
      { name: "Muted Gold", hex: "#B6925A" },
    ],
    overview:
      "Havenstone Realty is a conceptual real estate platform created by LumoraLabs to demonstrate how property agencies can combine luxury editorial presentation with practical listing discovery. All properties, agents, and testimonials shown in the demo are sample data for demonstration purposes.",
    businessChallenge:
      "Many property agencies display listings inside cluttered templates that undercut the perceived value of premium homes and make mobile browsing frustrating. Without intuitive location, type, and budget filters, serious buyers quickly drop off.",
    objectives: [
      "Establish an unmistakable luxury property brand aesthetic from the hero onward.",
      "Allow buyers and tenants to search listings by location and filter by property type, listing status, and price range.",
      "Give each property its own rich detail page with an interactive image gallery and direct agent contact.",
      "Present agent profiles and clearly labeled sample testimonials to model trust-building sections.",
      "Streamline private viewing and property enquiry submissions.",
    ],
    digitalStrategy:
      "The experience pairs serene architectural photography with functional search ergonomics. Visitors can move effortlessly from exploring curated collections on the homepage to filtering the full portfolio and requesting a viewing with the assigned advisor.",
    designDirection:
      "Rooted in warm ivory backgrounds, deep charcoal typography, soft stone surfaces, and muted brushed-gold accents. Headlines pair Fraunces editorial serif with clean Inter UI text to evoke a refined international brokerage.",
    featuresDeveloped: [
      "Six-page real estate experience (Home, Properties, Property Details, About, Agents, Contact)",
      "Homepage property search interface connecting directly to filtered listings",
      "Interactive multi-filter catalog (location, sale/rent status, property type, price range)",
      "Dynamic property detail pages with interactive image gallery switcher",
      "Dedicated advisor profiles with direct contact triggers",
      "Validated viewing enquiry forms and configurable WhatsApp integration",
      "Responsive desktop and mobile navigation drawer",
    ],
    technologiesUsed: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS v4",
      "Lucide Icons",
      "Fraunces & Inter Typography",
    ],
    intendedOutcomes: [
      "Higher perceived brand standard matching executive and luxury property inventory.",
      "Faster property discovery for buyers and tenants browsing on mobile devices.",
      "More direct, property-specific viewing enquiries routed cleanly to advisors.",
      "Flexible listing architecture ready to connect to a headless CMS or property database.",
    ],
    servicesDemonstrated: [
      "Business Website Development",
      "Interactive Search & Filtering",
      "Editorial Brand Direction",
      "Lead Capture Architecture",
    ],
  },
  {
    slug: "purespace-facilities",
    projectName: "PureSpace Facilities",
    industry: "Commercial Cleaning & Facilities Management",
    tagline:
      "A crisp corporate website built to reassure office managers, developers, and industrial operators seeking dependable cleaning partners.",
    demoHref: "/demos/purespace",
    heroImage: "/images/purespace/hero-lobby.jpg",
    heroImageAlt: "PureSpace Facilities spotless modern corporate lobby",
    previewSecondaryImage: "/images/agency/studio-strategy.jpg",
    previewSecondaryAlt: "Clean minimalist commercial workspace environment",
    palette: [
      { name: "Corporate Navy", hex: "#102A43" },
      { name: "Crisp White", hex: "#FFFFFF" },
      { name: "Soft Cool Grey", hex: "#F1F5F9" },
      { name: "Subtle Teal", hex: "#0D9488" },
    ],
    overview:
      "PureSpace Facilities is a conceptual demonstration built by LumoraLabs to show how commercial cleaning and facilities management businesses can project corporate reliability and convert contract enquiries. It is strictly a concept project and not a live client engagement.",
    businessChallenge:
      "Commercial cleaning is a trust-driven procurement decision, yet many cleaning company websites appear outdated or fail to distinguish corporate office maintenance, industrial floor care, residential deep cleaning, and full facilities management.",
    objectives: [
      "Project spotless professionalism, discipline, and operational clarity immediately.",
      "Organize service lines clearly across residential, commercial office, industrial, and facilities management.",
      "Highlight the industries served so corporate decision-makers quickly see relevance.",
      "Walk prospects through a straightforward onboarding and service process.",
      "Make requesting a service quote effortless via a validated service-selection form.",
    ],
    digitalStrategy:
      "Every page is structured like a clear executive brief: what we clean, who we serve, how onboarding works, and how to request a tailored site walkthrough and quote without friction.",
    designDirection:
      "Clean white breathing room, deep corporate navy authority, soft cool grey structural bands, and a restrained teal accent that subtly evokes freshness and hygiene without feeling clinical.",
    featuresDeveloped: [
      "Five-page corporate structure (Home, About, Services, Industries Served, Contact)",
      "Dedicated breakdowns for residential, commercial office, industrial, and facilities management",
      "Clear four-step service delivery process",
      "Industries served directory covering offices, estates, retail, healthcare, and warehousing",
      "Validated quote request form with interactive service selection",
      "Configurable WhatsApp integration and direct contact triggers",
      "Fully responsive layout with accessible mobile navigation",
    ],
    technologiesUsed: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS v4",
      "Lucide Icons",
      "Inter Typography",
    ],
    intendedOutcomes: [
      "Greater credibility when pitching recurring corporate, estate, or industrial cleaning contracts.",
      "Clearer self-qualification by prospects choosing the exact service line they need.",
      "Consistent visual presentation across mobile and desktop procurement reviews.",
      "Streamlined enquiry experience ready to connect to email or CRM automation.",
    ],
    servicesDemonstrated: [
      "Business Website Development",
      "Website Redesign & Optimization",
      "Corporate UX Architecture",
      "Service Quote Funnel",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
