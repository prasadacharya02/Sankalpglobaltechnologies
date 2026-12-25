import {
  BadgeCheck,
  BrainCircuit,
  Cloud,
  Code2,
  LayoutTemplate,
  LifeBuoy,
  Layers,
  Megaphone,
  PenTool,
  Frame,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconKey } from "@/lib/services";
import type { Differentiator } from "@/lib/content";

const serviceIcons: Record<ServiceIconKey, LucideIcon> = {
  code: Code2,
  brand: PenTool,
  print: Frame,
  design: LayoutTemplate,
  mobile: Smartphone,
  ai: BrainCircuit,
  security: ShieldCheck,
  cloud: Cloud,
  growth: Megaphone,
};

export function ServiceIcon({ name, className }: { name: ServiceIconKey; className?: string }) {
  const Icon = serviceIcons[name];
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}

const differentiatorIcons: Record<Differentiator["icon"], LucideIcon> = {
  spark: Sparkles,
  layers: Layers,
  user: UserRound,
  quality: BadgeCheck,
  support: LifeBuoy,
  growth: TrendingUp,
};

export function DifferentiatorIcon({
  name,
  className,
}: {
  name: Differentiator["icon"];
  className?: string;
}) {
  const Icon = differentiatorIcons[name];
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}

/** Brand monogram — a geometric S with a lime signal dot. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 34 34"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0.75" y="0.75" width="32.5" height="32.5" rx="9" stroke="currentColor" strokeOpacity="0.22" />
      <path
        d="M23 10.5H13.6a4.1 4.1 0 0 0 0 8.2h6.8a4.1 4.1 0 0 1 0 8.2H10"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <circle cx="23.4" cy="10.6" r="1.9" fill="#c9ff3d" />
    </svg>
  );
}

/** Instagram glyph (brand icons aren't part of lucide core). */
export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
