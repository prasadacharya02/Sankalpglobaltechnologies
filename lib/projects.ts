export type ProjectCategory = "Web" | "Brand" | "Product" | "AI";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  client: string;
  year: string;
  category: ProjectCategory;
  /** Short one-liner used on cards. */
  summary: string;
  tags: string[];
  cover: string;
  /** Alt text for the cover image. */
  coverAlt: string;
  services: string[];
  challenge: string;
  approach: string;
  outcome: string;
  highlights: string[];
  /**
   * Concept work is clearly labelled in the UI. Replace with real case studies
   * (and set to false) once client projects are ready to publish.
   */
  isConcept: boolean;
};

export const projects: Project[] = [
  {
    slug: "lumen-finance",
    title: "Lumen Finance",
    subtitle: "A calmer way to see your money",
    client: "Lumen",
    year: "2025",
    category: "Web",
    summary:
      "A banking dashboard rebuilt around clarity — every number explained, every action one step away.",
    tags: ["Next.js", "Design System", "Data Viz"],
    cover: "/images/work-lumen.jpg",
    coverAlt:
      "Dark fintech dashboard panels floating in layers, lit with electric lime charts and data lines",
    services: ["UI/UX Design", "Website Development", "Design System"],
    challenge:
      "Lumen's customers were arriving from a legacy banking app with cluttered screens and inconsistent language. The new platform needed to earn trust in seconds while surfacing complex financial data without overwhelming people.",
    approach:
      "We mapped the five decisions customers make most often, then designed backwards from those moments. A tight typographic system, one accent colour and a component library built alongside the engineering team kept the product coherent as it grew.",
    outcome:
      "The finished platform ships a fully keyboard-navigable dashboard, a documented component library and sub-second page transitions across the core flows.",
    highlights: [
      "48-component library documented in Storybook",
      "Accessible charts with keyboard + screen-reader support",
      "Reusable Next.js App Router architecture",
    ],
    isConcept: true,
  },
  {
    slug: "verdant-skin",
    title: "Verdant",
    subtitle: "Quiet luxury for a loud shelf",
    client: "Verdant Skin",
    year: "2025",
    category: "Brand",
    summary:
      "Identity and storefront for a botanical skincare label — restrained, tactile and built to be photographed.",
    tags: ["Branding", "Art Direction", "Shopify"],
    cover: "/images/work-verdant.jpg",
    coverAlt:
      "Matte black skincare packaging with a lime green accent band on a dark stone plinth, dramatic side light",
    services: ["Logo Design & Branding", "Website Development", "Art Direction"],
    challenge:
      "A founder-led skincare brand had strong product instincts but no visual language. Packaging, website and social presence each spoke differently, and the storefront converted poorly on mobile.",
    approach:
      "We built the brand from the material outward: a matte-black palette with a single lime signal, a wordmark drawn to survive being printed small, and editorial photography rules that any studio can follow.",
    outcome:
      "The result is a complete brand kit — marks, type, packaging templates, motion rules — plus a storefront that keeps the product photography centre stage.",
    highlights: [
      "Brand book with typography, colour and photography rules",
      "Packaging artwork ready for print",
      "Mobile-first storefront with 90+ Lighthouse target",
    ],
    isConcept: true,
  },
  {
    slug: "prysm-ai",
    title: "Prysm AI",
    subtitle: "Research at the speed of thought",
    client: "Prysm",
    year: "2026",
    category: "AI",
    summary:
      "An AI research assistant interface that shows its sources, streams its thinking and stays out of the way.",
    tags: ["AI", "Product Design", "RAG"],
    cover: "/images/work-prysm.jpg",
    coverAlt:
      "A glowing wireframe glass sphere in darkness with electric lime light trails orbiting it",
    services: ["AI Solutions", "UI/UX Design", "Website Development"],
    challenge:
      "Teams were pasting long documents into generic chat tools and losing track of where answers came from. Prysm needed a workspace where every answer is traceable, comparable and safe to share.",
    approach:
      "We designed the interface around citations first: source chips, inline references and a side-by-side evidence panel. Behind it sits a retrieval pipeline that chunks, embeds and ranks documents with evaluation runs on every prompt change.",
    outcome:
      "The prototype handles multi-document questions with visible provenance, streaming responses and a workspace that keeps research threads organised by project.",
    highlights: [
      "Retrieval-augmented pipeline with evaluation harness",
      "Streaming answers with inline source citations",
      "Guardrails and fallback messaging for low-confidence answers",
    ],
    isConcept: true,
  },
  {
    slug: "kinetic-health",
    title: "Kinetic Health",
    subtitle: "Recovery, made measurable",
    client: "Kinetic",
    year: "2025",
    category: "Product",
    summary:
      "A patient companion app that turns physiotherapy plans into a daily ritual people keep.",
    tags: ["React Native", "Motion", "Health"],
    cover: "/images/work-kinetic.jpg",
    coverAlt:
      "Two floating smartphones showing a minimal dark health interface with lime activity rings",
    services: ["Mobile App Development", "UI/UX Design", "Cloud & IT Solutions"],
    challenge:
      "Physiotherapy adherence collapses the moment a patient leaves the clinic. The app had to make a repetitive routine feel rewarding without turning recovery into a game.",
    approach:
      "We interviewed clinicians and patients, then designed a single daily card: today's movement, a timer that counts with you, and a streak that celebrates consistency rather than intensity. Motion design carries the feedback.",
    outcome:
      "A cross-platform app with offline-first session tracking, clinician-visible progress summaries and a notification rhythm tuned to each recovery plan.",
    highlights: [
      "Offline-first session tracking with sync",
      "Motion-led progress feedback",
      "Clinician dashboard for plan adherence",
    ],
    isConcept: true,
  },
  {
    slug: "atlas-freight",
    title: "Atlas Freight",
    subtitle: "Every shipment, one view",
    client: "Atlas Logistics",
    year: "2024",
    category: "Web",
    summary:
      "A logistics control tower that turns scattered carrier updates into a single live operational picture.",
    tags: ["Next.js", "Maps", "Realtime"],
    cover: "/images/work-atlas.jpg",
    coverAlt:
      "A dark globe sculpture drawn in glowing lime wireframe routes floating in black space",
    services: ["Website Development", "UI/UX Design", "Cloud & IT Solutions"],
    challenge:
      "Operations teams were reconciling spreadsheets, carrier portals and phone calls while customers waited for answers. Nothing was wrong with the data — it just lived in six places.",
    approach:
      "We built a control tower interface around exceptions, not lists: delayed shipments surface first with the reason and the recommended next action. Realtime streams keep the map honest, and everything is filterable by lane, carrier and priority.",
    outcome:
      "One screen now replaces six tabs, with realtime shipment state, exception queues and shareable customer-facing tracking pages.",
    highlights: [
      "Realtime shipment map with exception-first queues",
      "Shareable branded tracking pages",
      "Role-based access for ops, support and customers",
    ],
    isConcept: true,
  },
  {
    slug: "sentinel-ops",
    title: "Sentinel Ops",
    subtitle: "Security you can actually read",
    client: "Sentinel",
    year: "2026",
    category: "Product",
    summary:
      "A security monitoring console that translates raw alerts into prioritised, plain-language actions.",
    tags: ["Cybersecurity", "Cloud", "Dashboards"],
    cover: "/images/work-sentinel.jpg",
    coverAlt:
      "A translucent faceted glass shield refracting electric lime light against a deep black background",
    services: ["Cybersecurity", "Cloud & IT Solutions", "UI/UX Design"],
    challenge:
      "Alert fatigue was the real vulnerability: dozens of daily warnings, no shared language between engineers and leadership, and no clear sense of what to fix first.",
    approach:
      "We designed a triage model that scores risk by exposure and business impact, then wrote every finding as a plain-language sentence with a suggested fix. Infrastructure hardening ran in parallel with the interface work.",
    outcome:
      "Security reviews that used to take a week now produce a prioritised, board-readable summary in minutes — with the technical detail one click deeper.",
    highlights: [
      "Risk-scored triage with plain-language summaries",
      "Cloud hardening and least-privilege access model",
      "Audit trail for every resolved finding",
    ],
    isConcept: true,
  },
];

export const projectCategories = ["All", "Web", "Brand", "Product", "AI"] as const;
export type ProjectFilter = (typeof projectCategories)[number];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
