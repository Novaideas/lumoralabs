export interface AgencyService {
  id: string;
  title: string;
  shortDescription: string;
  iconName:
    | "Globe"
    | "RefreshCw"
    | "Target"
    | "Workflow"
    | "Share2"
    | "TrendingUp";
  involves: string;
  problemSolved: string;
  deliverables: string[];
  whoBenefits: string;
  howToStart: string;
}

export const agencyServices: AgencyService[] = [
  {
    id: "website-development",
    title: "Business Website Development",
    shortDescription:
      "Custom, fast, mobile-responsive websites structured to build immediate credibility and turn visitors into qualified enquiries.",
    iconName: "Globe",
    involves:
      "End-to-end discovery, information architecture, bespoke visual design, modern responsive development, technical SEO foundations, and launch deployment tailored to your brand and market.",
    problemSolved:
      "Many growing businesses rely solely on social media profiles or outdated brochure sites that fail to earn trust from serious corporate buyers, homeowners, or international clients.",
    deliverables: [
      "Custom responsive website built with clean modern architecture",
      "Clear conversion paths, enquiry forms, and WhatsApp integration",
      "On-page SEO metadata, sitemap, robots.txt, and semantic structure",
      "Accessible navigation tested across mobile, tablet, and desktop screens",
      "Handover documentation explaining how to update content and contacts",
    ],
    whoBenefits:
      "Solar installation firms, real estate agencies, commercial cleaning companies, service providers, and startups ready for a dependable digital home.",
    howToStart:
      "Submit a brief through our Contact page outlining your business goals, target audience, and timeline. We follow up to align on scope and page structure.",
  },
  {
    id: "website-redesign",
    title: "Website Redesign & Optimization",
    shortDescription:
      "Transforming slow, dated, or underperforming websites into clear, confident, conversion-focused digital platforms.",
    iconName: "RefreshCw",
    involves:
      "A thorough audit of your existing site's visual presentation, mobile usability, page hierarchy, loading speed, and enquiry friction—followed by a structured redesign and rebuild.",
    problemSolved:
      "Even businesses with strong real-world reputations lose enquiries when prospects land on cluttered layouts, broken mobile menus, confusing service pages, or slow-loading assets.",
    deliverables: [
      "Usability, messaging, and visual hierarchy audit",
      "Refreshed visual direction aligned with your market positioning",
      "Rebuilt mobile-first responsive templates and clearer navigation",
      "Streamlined enquiry and quotation forms with validation",
      "Performance cleanup and image optimization",
    ],
    whoBenefits:
      "Established businesses whose current website no longer reflects the standard of their work or struggles to convert visitors on mobile devices.",
    howToStart:
      "Share your current website URL and the main issues you want solved via our Contact page. We will review it and outline a focused redesign roadmap.",
  },
  {
    id: "lead-generation",
    title: "Landing Pages & Lead Generation",
    shortDescription:
      "Focused campaign pages and structured enquiry funnels built specifically to capture ready-to-buy prospects.",
    iconName: "Target",
    involves:
      "Dedicated offer positioning, persuasive page layout, targeted call-to-action flows, validated quotation or booking forms, and direct messaging handoffs for paid or organic campaigns.",
    problemSolved:
      "Sending advertising or social media traffic to a generic homepage wastes budget because visitors are not guided toward a single clear next step.",
    deliverables: [
      "Campaign-specific landing page structured around one clear offer",
      "Tailored lead capture or quote request form with validation",
      "Direct WhatsApp and email enquiry routing options",
      "Mobile-first layout designed for fast scanning and action",
      "Clean structure ready for analytics and campaign tracking",
    ],
    whoBenefits:
      "Businesses launching promotions, running paid social or search campaigns, or targeting specific high-value services such as commercial solar quotes or property viewings.",
    howToStart:
      "Tell us about the specific service or offer you want to promote and where your traffic comes from. We will recommend the right landing page structure.",
  },
  {
    id: "automation-crm",
    title: "Business Automation & CRM Integration",
    shortDescription:
      "Connecting your website forms, follow-up emails, and customer tracking tools so enquiries are never missed.",
    iconName: "Workflow",
    involves:
      "Mapping how enquiries move through your business, integrating validated web forms with email services or CRM pipelines, and setting up practical follow-up workflows.",
    problemSolved:
      "Leads often slip through the cracks when enquiries sit in scattered inboxes, spreadsheets, or chat threads without structured follow-up.",
    deliverables: [
      "Enquiry flow mapping from first click to sales follow-up",
      "Documented form-to-email or CRM webhook integration setup",
      "Structured lead capture fields tailored to your sales process",
      "Confirmation and notification workflow planning",
      "Practical team handover notes for managing incoming requests",
    ],
    whoBenefits:
      "Service businesses handling recurring quote requests, property viewing bookings, or multi-step commercial proposals.",
    howToStart:
      "List the tools you currently use (email, spreadsheets, CRM, or WhatsApp) in your project brief so we can design a practical, maintainable workflow.",
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    shortDescription:
      "Consistent, on-brand social content and channel positioning that keeps your business visible and credible.",
    iconName: "Share2",
    involves:
      "Content pillar planning, visual direction for social feeds, caption writing, consistent publishing cadence, and alignment between social profiles and your website enquiry flows.",
    problemSolved:
      "Inconsistent posting and off-brand graphics make capable businesses look inactive or unprofessional when prospects check their pages before reaching out.",
    deliverables: [
      "Channel positioning and content pillar framework",
      "Branded visual templates matching your website identity",
      "Structured posting calendar and audience-focused captions",
      "Profile bio and call-to-action alignment with your site",
      "Periodic content review to refine messaging over time",
    ],
    whoBenefits:
      "Growing SMEs, solar installers, real estate brands, and cleaning firms seeking a dependable, professional social presence without managing it alone.",
    howToStart:
      "Let us know which platforms your audience uses and share your current handles through our Contact page to discuss monthly management options.",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Content Creation",
    shortDescription:
      "Strategic messaging, educational content, and campaign creative designed to attract the right buyers.",
    iconName: "TrendingUp",
    involves:
      "Clarifying your value proposition, creating clear service messaging and visual assets, structuring content around customer objections, and aligning marketing campaigns with conversion-ready pages.",
    problemSolved:
      "Posting without strategy or running ads without persuasive content generates attention without turning that attention into real business enquiries.",
    deliverables: [
      "Messaging hierarchy and audience positioning notes",
      "Website and campaign copywriting focused on buyer clarity",
      "Visual content planning tailored to your industry",
      "Campaign landing alignment to reduce drop-off",
      "Ongoing optimization guidance grounded in real enquiry quality",
    ],
    whoBenefits:
      "Businesses entering new markets, launching new service lines, or seeking more consistent inbound demand across Nigeria and internationally.",
    howToStart:
      "Share your primary growth goal and target customer profile in our enquiry form so we can recommend the right marketing and content focus.",
  },
];

export interface IndustryItem {
  id: string;
  title: string;
  subtitle: string;
  demoName: string;
  demoHref: string;
  caseStudyHref: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  intro: string;
  challenges: string[];
  solutions: string[];
}

export const agencyIndustries: IndustryItem[] = [
  {
    id: "solar-electrical",
    title: "Solar & Electrical",
    subtitle: "Technical credibility that converts quote requests",
    demoName: "Solvanta Energy",
    demoHref: "/demos/solvanta",
    caseStudyHref: "/portfolio/solvanta-energy",
    image: "/images/solvanta/hero-solar.jpg",
    imageAlt: "Modern commercial building rooftop fitted with monocrystalline solar panels",
    accentColor: "#65d42e",
    intro:
      "Solar and electrical installations represent major capital decisions for homeowners and businesses. Prospects need to see technical competence, clean project documentation, and an effortless way to request a site assessment.",
    challenges: [
      "Prospects hesitate when websites look informal or fail to explain residential versus commercial capabilities.",
      "Unstructured enquiry forms miss critical sizing details like location, property type, and load needs.",
      "Project photos are often scattered across social media instead of organized in a trustworthy gallery.",
    ],
    solutions: [
      "Authoritative technical design communicating reliability and engineering discipline.",
      "Structured quotation form capturing property type, location, service needed, and project scope.",
      "Categorized residential, commercial, and backup-power service pages with clean project galleries.",
    ],
  },
  {
    id: "real-estate",
    title: "Real Estate",
    subtitle: "Editorial presentation built for high-value properties",
    demoName: "Havenstone Realty",
    demoHref: "/demos/havenstone",
    caseStudyHref: "/portfolio/havenstone-realty",
    image: "/images/havenstone/hero-villa.jpg",
    imageAlt: "Contemporary luxury villa at twilight with warm interior glow and infinity pool",
    accentColor: "#b6925a",
    intro:
      "Property buyers, renters, and investors judge an agency's standard within seconds. A premium real estate platform must showcase listings beautifully while making search, filtering, and agent contact effortless.",
    challenges: [
      "Generic listing templates diminish the perceived value of executive and luxury properties.",
      "Visitors leave quickly when they cannot filter easily by location, property type, or budget range.",
      "Direct viewing requests and agent contact options are frequently buried or broken on mobile.",
    ],
    solutions: [
      "Refined luxury visual language using ivory, charcoal, and muted gold accents.",
      "Interactive property search and multi-criteria filtering for sales and rentals.",
      "Dedicated property detail pages with image galleries, agent profiles, and enquiry forms.",
    ],
  },
  {
    id: "commercial-cleaning",
    title: "Commercial Cleaning",
    subtitle: "Corporate trust for facilities and contract tenders",
    demoName: "PureSpace Facilities",
    demoHref: "/demos/purespace",
    caseStudyHref: "/portfolio/purespace-facilities",
    image: "/images/purespace/hero-lobby.jpg",
    imageAlt: "Spotless modern corporate lobby with gleaming marble floors and clean glass facade",
    accentColor: "#0d9488",
    intro:
      "Facility managers, office administrators, and industrial operators hire cleaning partners for reliability, consistency, and clear accountability. The website must look as spotless and organized as the service delivered.",
    challenges: [
      "Many cleaning websites feel generic, failing to reassure corporate procurement teams.",
      "Residential, office, industrial, and facilities services are often lumped together unclearly.",
      "Requesting a recurring contract quote takes too many emails or phone calls.",
    ],
    solutions: [
      "Clean corporate navy, white, and subtle teal aesthetic communicating hygiene and precision.",
      "Dedicated service categories and industries-served overview tailored to decision-makers.",
      "Streamlined service-selection quote request form with WhatsApp and direct contact options.",
    ],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We take time to understand your business model, target customers, current challenges, and commercial objectives before sketching a single layout.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We map out the right site structure, messaging hierarchy, conversion flows, and technical architecture tailored to how your buyers decide.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We design and develop a responsive, fast, accessible platform with distinct visual craft, clean code, and validated enquiry workflows.",
  },
  {
    number: "04",
    title: "Launch & Grow",
    description:
      "We test across devices, deploy cleanly with SEO foundations, and provide guidance so your website continues supporting real business growth.",
  },
];

export const trustPillars = [
  {
    title: "Strategy Before Decoration",
    description:
      "Every section, headline, and button exists to answer a buyer's question, establish credibility, and guide them toward making an enquiry.",
  },
  {
    title: "Industry-Specific Thinking",
    description:
      "A solar installer, a luxury property agency, and a commercial cleaning firm do not sell the same way. We design distinct experiences built around each market.",
  },
  {
    title: "Honest, Transparent Craft",
    description:
      "We believe trust is built through clarity—no inflated promises, no fabricated metrics, and no misleading form submissions or broken placeholders.",
  },
  {
    title: "Built for Nigeria & Beyond",
    description:
      "Mobile-first performance, clean WhatsApp-ready enquiry paths, and international design standards suited for both local and global customers.",
  },
];
