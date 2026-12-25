import type { Metadata, Viewport } from "next";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/instrument-sans/wght-italic.css";
import "./globals.css";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/layout/Cursor";
import { SmoothScrollProvider } from "@/lib/hooks/use-smooth-scroll";
import { PageTransition } from "@/components/providers/PageTransition";
import { site } from "@/lib/site";

const title = "Sankalp Global Technologies — From Idea to Impact";
const description = site.description;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.shortName} Global Technologies`,
  },
  description,
  applicationName: site.name,
  keywords: [
    "Sankalp Global Technologies",
    "digital agency",
    "poster design",
    "graphic design studio",
    "web development",
    "UI UX design",
    "branding",
    "mobile app development",
    "AI solutions",
    "cybersecurity",
    "cloud solutions",
    "India digital studio",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#050604",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  slogan: site.tagline,
  description: site.description,
  foundingDate: site.founded,
  sameAs: [site.instagramUrl],
  knowsAbout: [
    "Website Development",
    "Logo Design & Branding",
    "UI/UX Design",
    "Mobile App Development",
    "AI Solutions",
    "Cybersecurity",
    "Cloud & IT Solutions",
    "Digital Marketing",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <noscript>
          <style>{`.fade-up{opacity:1 !important;animation:none !important}[style*="opacity:0"]{opacity:1 !important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScrollProvider>
          <Cursor />
          <Navbar />
          <PageTransition>
            <main id="main" className="relative">
              {children}
            </main>
            <Footer />
          </PageTransition>
        </SmoothScrollProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
