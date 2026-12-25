/**
 * Central brand / site configuration.
 * Update contact details, social handles and navigation in one place.
 */

export const site = {
  name: "Sankalp Global Technologies",
  shortName: "Sankalp",
  tagline: "From Idea to Impact.",
  description:
    "Sankalp Global Technologies is a digital technology and creative solutions studio building innovative websites, brand identities, poster and campaign design, UI/UX, mobile apps, AI solutions and secure cloud systems that help businesses grow.",
  email: "sankalpglobaltechnologies@gmail.com",
  instagramHandle: "@sankalpglobaltechnologies",
  instagramUrl: "https://www.instagram.com/sankalpglobaltechnologies",
  location: "India · Working worldwide",
  founded: "2024",
  availability: "Open for new projects",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sankalpglobaltechnologies.com",
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Section id on the home page, used for smooth in-page scrolling. */
  sectionId?: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/", sectionId: "top" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Our Work", href: "/#work", sectionId: "work" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const footerNavigation: NavItem[] = [
  ...navItems,
  { label: "All Projects", href: "/work" },
];

export const socials = [
  {
    label: "Instagram",
    href: site.instagramUrl,
    handle: site.instagramHandle,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    handle: site.email,
    external: false,
  },
] as const;
