import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { InstagramIcon, LogoMark } from "@/components/ui/Icons";
import { BackToTop } from "@/components/layout/BackToTop";
import { footerNavigation, site } from "@/lib/site";
import { services } from "@/lib/services";

const wordmark = "SANKALP";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-obsidian">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -bottom-40 left-1/2 size-[46rem] -translate-x-1/2 rounded-full bg-lime/[0.07] blur-[150px]" />
        <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(70%_70%_at_50%_100%,black,transparent)]" />
      </div>

      <div className="shell relative pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* CTA */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <LogoMark className="size-8 text-white/70" />
              <p className="eyebrow text-[0.6rem] text-lime">Next step</p>
            </div>

            <RevealText
              as="h2"
              text={"LET'S BUILD\nSOMETHING *WORTH REMEMBERING*."}
              className="mt-6 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium uppercase leading-[0.95] tracking-[-0.04em] text-white"
              stagger={0.05}
            />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Button href="/#contact" size="lg" variant="primary">
                  Start a project
                </Button>
              </Magnetic>
              <a
                href={`mailto:${site.email}`}
                className="link-line inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-lime"
              >
                {site.email}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5">
            <nav aria-label="Footer navigation">
              <h3 className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-ash">
                Navigate
              </h3>
              <ul className="mt-5 space-y-3">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="link-line text-[0.82rem] text-white/70 transition-colors hover:text-lime"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-ash">
                Services
              </h3>
              <ul className="mt-5 space-y-3">
                {services.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <Link
                      href="/#services"
                      className="link-line text-[0.82rem] text-white/70 transition-colors hover:text-lime"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/#services"
                    className="inline-flex items-center gap-1 text-[0.82rem] text-lime/90 transition-colors hover:text-lime"
                  >
                    All services
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-ash">
                Connect
              </h3>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[0.82rem] text-white/70 transition-colors hover:text-lime"
                  >
                    <InstagramIcon className="size-4" />
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="link-line text-[0.82rem] break-all text-white/70 transition-colors hover:text-lime"
                  >
                    Email us
                  </a>
                </li>
                <li className="text-[0.78rem] leading-relaxed text-ash">{site.location}</li>
              </ul>

              <div className="mt-6 flex items-center gap-2">
                <span className="status-dot size-1.5 rounded-full bg-lime" aria-hidden="true" />
                <span className="text-[0.58rem] uppercase tracking-[0.16em] text-ash">
                  {site.availability}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="mt-16 select-none md:mt-24" aria-hidden="true">
          <div className="group flex items-end justify-between gap-4 border-t border-white/8 pt-6">
            <p className="flex font-display text-[clamp(3.6rem,17.4vw,17rem)] font-medium uppercase leading-[0.78] tracking-[-0.05em] text-white/90">
              {wordmark.split("").map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="inline-block transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-3 hover:text-lime"
                  style={{ transitionDelay: `${index * 22}ms` }}
                >
                  {letter}
                </span>
              ))}
              <span className="text-lime">.</span>
            </p>
            <span className="mb-3 hidden shrink-0 text-right text-[0.55rem] font-semibold uppercase leading-relaxed tracking-[0.2em] text-ash md:block">
              Est. {site.founded}
              <br />
              India — Worldwide
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/8 py-8 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.62rem] uppercase tracking-[0.16em] text-ash">
            <span>
              © {year} {site.name}
            </span>
            <span className="hidden sm:inline">All rights reserved</span>
            <span className="text-white/60">{site.tagline}</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${site.instagramHandle}`}
              className="flex size-10 items-center justify-center rounded-full border border-white/12 text-white/60 transition-colors hover:border-lime/60 hover:text-lime"
            >
              <InstagramIcon className="size-4" />
            </a>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
