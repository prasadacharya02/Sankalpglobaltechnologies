"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ParticleField } from "@/components/hero/ParticleField";
import { RevealText } from "@/components/ui/RevealText";
import { Marquee } from "@/components/ui/Marquee";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { gsap } from "@/lib/gsap";
import { useSectionNavigation } from "@/lib/hooks/use-smooth-scroll";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/** SSR-safe entrance: CSS driven, visible even before hydration. */
function fadeStyle(delay: number): React.CSSProperties {
  return { ["--fade-delay" as string]: `${delay}ms` } as React.CSSProperties;
}

export function Hero() {
  const navigate = useSectionNavigation();
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // Mouse-responsive background glow (desktop, motion allowed).
  useEffect(() => {
    const element = glowRef.current;
    if (!element || reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(element, "x", { duration: 1.6, ease: "power3.out" });
    const yTo = gsap.quickTo(element, "y", { duration: 1.6, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      xTo((event.clientX / window.innerWidth - 0.5) * 90);
      yTo((event.clientY / window.innerHeight - 0.5) * 70);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      gsap.killTweensOf(element);
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[76px]"
      aria-labelledby="hero-heading"
    >
      {/* ---------- Background layers ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(130%_85%_at_50%_-15%,rgba(201,255,61,0.16),transparent_58%)]" />
        <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(75%_65%_at_50%_35%,black,transparent)]" />
        <div
          ref={glowRef}
          className="absolute right-[-8%] top-[-14%] size-[34rem] rounded-full bg-lime/10 blur-[130px] md:size-[42rem]"
        />
        <div className="absolute bottom-[-10%] left-[-10%] size-[26rem] rounded-full bg-mint/[0.07] blur-[120px]" />
        <ParticleField className="absolute inset-0 h-full w-full opacity-90" />

        {/* Orbit detail — slow rotating rings for depth */}
        <div className="absolute -right-[18%] top-[4%] hidden opacity-70 md:block lg:-right-[8%]">
          <svg viewBox="0 0 800 800" className="spin-slow size-[32rem] text-white/15 lg:size-[42rem]">
            <circle
              cx="400"
              cy="400"
              r="386"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2 12"
            />
            <circle cx="400" cy="400" r="300" fill="none" stroke="rgba(201,255,61,0.18)" strokeWidth="1" />
            <path
              d="M400 14 A386 386 0 0 1 786 400"
              fill="none"
              stroke="rgba(201,255,61,0.4)"
              strokeWidth="2"
            />
            <circle cx="786" cy="400" r="5" fill="#c9ff3d" />
          </svg>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      </div>

      <div className="shell relative flex flex-1 flex-col justify-between gap-10 pb-6 pt-6 md:pt-10 lg:gap-8">
        {/* ---------- Top meta row ---------- */}
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="fade-up flex items-center gap-3" style={fadeStyle(120)}>
            <span className="flex size-2 items-center justify-center" aria-hidden="true">
              <span className="status-dot size-1.5 rounded-full bg-lime" />
            </span>
            <p className="eyebrow text-[0.62rem]">Digital technology &amp; creative studio</p>
          </div>

          <div className="fade-up flex items-center gap-4 md:gap-8" style={fadeStyle(240)}>
            <span className="hidden text-right text-[0.62rem] font-semibold uppercase leading-relaxed tracking-[0.22em] text-fog sm:block">
              {site.location}
            </span>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-lime"
            >
              {site.instagramHandle}
              <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* ---------- Headline ---------- */}
        <RevealText
          as="h1"
          id="hero-heading"
          trigger="load"
          delay={0.18}
          duration={1.15}
          stagger={0.075}
          text={"WE TURN *IDEAS*\nINTO ~DIGITAL~\n*EXPERIENCES.*"}
          className="font-display text-[clamp(2.4rem,min(9.5vw,12.5vh),10rem)] font-medium uppercase leading-[0.86] tracking-[-0.05em] text-white"
        />

        {/* ---------- Supporting row ---------- */}
        <div
          className="fade-up flex flex-col gap-8 border-t border-white/8 pt-6 lg:flex-row lg:items-end lg:justify-between"
          style={fadeStyle(820)}
        >
          <div className="flex max-w-xl flex-col gap-6">
            <p className="max-w-md text-[0.95rem] leading-relaxed text-fog md:text-base">
              We build innovative digital experiences, powerful websites and creative solutions
              that help businesses grow.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.18}>
                <Button
                  size="lg"
                  variant="primary"
                  href="/#work"
                  onClick={(event) => navigate(event, "/#work")}
                >
                  Explore Our Work
                </Button>
              </Magnetic>
              <Magnetic strength={0.18}>
                <Button
                  size="lg"
                  variant="secondary"
                  href="/#contact"
                  onClick={(event) => navigate(event, "/#contact")}
                >
                  Let&apos;s Talk
                </Button>
              </Magnetic>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-x-8 gap-y-5">
            <div className="flex flex-col gap-1.5">
              <span className="eyebrow text-[0.55rem] text-ash">Tagline</span>
              <span className="font-display text-sm uppercase tracking-[0.18em] text-white">
                {site.tagline}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate(undefined, "/#about")}
              className="group flex items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-lime"
            >
              <span
                className="relative flex h-10 w-5 items-start justify-center rounded-full border border-white/20 transition-colors group-hover:border-lime/60"
                aria-hidden="true"
              >
                <span className="mt-1.5 size-1 animate-bounce rounded-full bg-lime" />
              </span>
              Scroll
            </button>

            <a
              href="#about"
              onClick={(event) => navigate(event, "/#about")}
              aria-label="Jump to the about section"
              className="flex size-12 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-500 hover:border-lime hover:bg-lime hover:text-ink"
            >
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* ---------- Service ticker ---------- */}
      <div className="relative border-y border-white/8 bg-ink/40 py-3.5 backdrop-blur-sm">
        <Marquee
          items={[...services.map((service) => service.title), "From Idea to Impact"]}
          duration={52}
          itemClassName="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-white/55"
        />
      </div>
    </section>
  );
}
