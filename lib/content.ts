export type ProcessStep = {
  id: string;
  index: string;
  title: string;
  timing: string;
  description: string;
  deliverables: string[];
};

export const processSteps: ProcessStep[] = [
  {
    id: "discover",
    index: "01",
    title: "Discover",
    timing: "Week 1",
    description:
      "We start by listening. Goals, constraints, competitors and the people who will actually use the thing — mapped before a single pixel is drawn.",
    deliverables: ["Discovery workshop", "Brief & success metrics", "Audience & competitor map"],
  },
  {
    id: "strategize",
    index: "02",
    title: "Strategize",
    timing: "Week 1–2",
    description:
      "A clear plan beats a fast guess. We define scope, architecture and the shortest path to a result worth shipping.",
    deliverables: ["Scope & roadmap", "Technical architecture", "Content & SEO plan"],
  },
  {
    id: "design",
    index: "03",
    title: "Design",
    timing: "Week 2–4",
    description:
      "Identity, interface and motion designed together. You see real screens early, in high fidelity, with rationale attached.",
    deliverables: ["Visual direction", "Interactive prototype", "Design system"],
  },
  {
    id: "develop",
    index: "04",
    title: "Develop",
    timing: "Week 4–7",
    description:
      "Engineered in reviewable increments with previews you can click. Accessibility and performance are part of the definition of done.",
    deliverables: ["Production build", "CMS & integrations", "QA & accessibility pass"],
  },
  {
    id: "launch",
    index: "05",
    title: "Launch",
    timing: "Week 7–8",
    description:
      "Migration, analytics, redirects and monitoring handled in a deliberate sequence — launch day should be quiet, not chaotic.",
    deliverables: ["Deployment & monitoring", "Analytics setup", "Handover documentation"],
  },
  {
    id: "support",
    index: "06",
    title: "Support",
    timing: "Ongoing",
    description:
      "We stay after the applause: monitoring, iterations and improvements informed by how people actually behave.",
    deliverables: ["Maintenance plan", "Performance reviews", "Iteration cycles"],
  },
];

export type Principle = {
  index: string;
  title: string;
  description: string;
};

export const coreValues: Principle[] = [
  {
    index: "01",
    title: "Clarity before code",
    description:
      "We solve the right problem first. Sharp thinking up front saves months of expensive rebuilding later.",
  },
  {
    index: "02",
    title: "Craft is non-negotiable",
    description:
      "Typography, motion, load time, the empty state nobody asked about — details are the difference between fine and memorable.",
  },
  {
    index: "03",
    title: "Partnership, not handoff",
    description:
      "You work directly with the people building your product. No relay race, no lost context, no account-manager fog.",
  },
  {
    index: "04",
    title: "Momentum with accountability",
    description:
      "Weekly releases, visible progress and honest timelines. If something shifts, you hear it from us first.",
  },
];

export type Differentiator = {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: "spark" | "layers" | "user" | "quality" | "support" | "growth";
};

export const differentiators: Differentiator[] = [
  {
    id: "innovation",
    index: "01",
    title: "Innovation-driven approach",
    description:
      "We evaluate new tools on merit — AI, edge rendering, motion systems — and adopt what genuinely lifts the product.",
    icon: "spark",
  },
  {
    id: "technology",
    index: "02",
    title: "Modern technologies",
    description:
      "Next.js, TypeScript, React and cloud-native infrastructure: fast by default, maintainable by design.",
    icon: "layers",
  },
  {
    id: "design",
    index: "03",
    title: "User-focused design",
    description:
      "Every layout decision traces back to a real user need, tested with real people before it ships.",
    icon: "user",
  },
  {
    id: "quality",
    index: "04",
    title: "Quality development",
    description:
      "Typed code, reviewed pull requests, automated checks and accessibility baked into the definition of done.",
    icon: "quality",
  },
  {
    id: "support",
    index: "05",
    title: "Reliable support",
    description:
      "Clear channels, quick responses and a maintenance rhythm that keeps your platform healthy after launch.",
    icon: "support",
  },
  {
    id: "business",
    index: "06",
    title: "Business-oriented solutions",
    description:
      "We measure success in leads, retention and revenue — not in awards for their own sake.",
    icon: "growth",
  },
];
