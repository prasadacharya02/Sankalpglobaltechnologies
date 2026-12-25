export type ServiceIconKey =
  | "code"
  | "brand"
  | "print"
  | "design"
  | "mobile"
  | "ai"
  | "security"
  | "cloud"
  | "growth";

export type Service = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  bullets: string[];
  icon: ServiceIconKey;
  tags: string[];
};

export const services: Service[] = [
  {
    id: "website-development",
    index: "01",
    title: "Website Development",
    shortTitle: "Websites",
    description:
      "Fast, resilient, search-friendly websites engineered from scratch — built to look remarkable and to hold up under real traffic.",
    bullets: [
      "Next.js & headless CMS builds",
      "Commerce, portals and web apps",
      "Core Web Vitals & technical SEO",
    ],
    icon: "code",
    tags: ["Next.js", "TypeScript", "Headless CMS", "SEO"],
  },
  {
    id: "logo-design-branding",
    index: "02",
    title: "Logo Design & Branding",
    shortTitle: "Branding",
    description:
      "Identity systems with a point of view: marks, type, colour and voice that make a young company feel established from day one.",
    bullets: ["Logo & visual identity", "Brand guidelines & assets", "Pitch & social collateral"],
    icon: "brand",
    tags: ["Identity", "Art Direction", "Guidelines"],
  },
  {
    id: "poster-graphic-design",
    index: "03",
    title: "Poster & Graphic Design",
    shortTitle: "Graphics",
    description:
      "Campaign-grade graphics: posters, launch visuals, decks and social systems that make a brand impossible to scroll past.",
    bullets: ["Poster & campaign key visuals", "Social and ad creative systems", "Print, packaging & templates"],
    icon: "print",
    tags: ["Posters", "Campaigns", "Print", "Art Direction"],
  },
  {
    id: "ui-ux-design",
    index: "04",
    title: "UI/UX Design",
    shortTitle: "Product Design",
    description:
      "Research-led product design that turns complicated workflows into interfaces people actually enjoy using.",
    bullets: ["Product discovery & flows", "Design systems in Figma", "Prototypes & usability testing"],
    icon: "design",
    tags: ["Figma", "Design Systems", "Prototyping"],
  },
  {
    id: "mobile-app-development",
    index: "05",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    description:
      "Cross-platform apps with native feel — from first screen to store release, built on a single maintainable codebase.",
    bullets: ["React Native & Flutter", "Offline-first architecture", "App Store & Play release"],
    icon: "mobile",
    tags: ["React Native", "Flutter", "Expo"],
  },
  {
    id: "ai-solutions",
    index: "06",
    title: "AI Solutions",
    shortTitle: "AI Solutions",
    description:
      "Practical AI: assistants, document intelligence and automation wired into the tools your team already relies on.",
    bullets: ["LLM assistants & RAG search", "Workflow automation", "Model evaluation & guardrails"],
    icon: "ai",
    tags: ["LLM", "RAG", "Automation", "Python"],
  },
  {
    id: "cybersecurity",
    index: "07",
    title: "Cybersecurity",
    shortTitle: "Security",
    description:
      "Security treated as a product requirement — hardened applications, audited infrastructure and teams trained to respond.",
    bullets: ["Security audits & hardening", "Auth, encryption & compliance", "Monitoring & incident readiness"],
    icon: "security",
    tags: ["Audits", "OWASP", "Compliance"],
  },
  {
    id: "cloud-it-solutions",
    index: "08",
    title: "Cloud & IT Solutions",
    shortTitle: "Cloud & IT",
    description:
      "Infrastructure that scales calmly: containerised deployments, CI/CD pipelines and observability you can trust.",
    bullets: ["Cloud architecture & migration", "CI/CD & infrastructure as code", "Managed DevOps & uptime"],
    icon: "cloud",
    tags: ["AWS", "Docker", "CI/CD", "Terraform"],
  },
  {
    id: "digital-marketing",
    index: "09",
    title: "Digital Marketing",
    shortTitle: "Growth",
    description:
      "Attention engineered with intent — content, performance campaigns and analytics that show exactly what worked.",
    bullets: ["SEO & content strategy", "Paid social & search", "Analytics & conversion tracking"],
    icon: "growth",
    tags: ["SEO", "Performance", "Analytics"],
  },
];

export const serviceOptions = services.map((service) => service.title);
