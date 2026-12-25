"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";
import { Marquee } from "@/components/ui/Marquee";
import { CircularBadge } from "@/components/ui/CircularBadge";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { gsap, registerGsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks/use-isomorphic-layout-effect";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { useSectionNavigation } from "@/lib/hooks/use-smooth-scroll";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/**
 * Hero — a framed, full-height opening shot.
 * Oversized type sits at opposite corners of the viewport, the circular
 * wordmark drifts across the portal, and everything else is a hairline.
 */
export function Hero() {
  const navigate = useSectionNavigation();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState<string | null>(null);

  // Local studio clock (Jesko-style live meta). Rendered client-side only so
  // the server HTML never disagrees with the visitor's clock.
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  // Scroll parallax on the background plate.
  useEffect(() => {
    const section = sectionRef.current;
    const image = plateRef.current;
    if (!section || !image || reducedMotion) return;

    registerGsap();
    const context = gsap.context(() => {
      gsap.to(image, {
        yPercent: 9,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => context.revert();
  }, [reducedMotion]);

  // Mouse-responsive plate (desktop, motion allowed).
  useEffect(() => {
    const wrap = imageWrapRef.current;
    if (!wrap || reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(wrap, "x", { duration: 1.8, ease: "power3.out" });
    const yTo = gsap.quickTo(wrap, "y", { duration: 1.8, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      xTo((event.clientX / window.innerWidth - 0.5) * -18);
      yTo((event.clientY / window.innerHeight - 0.5) * -14);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      gsap.killTweensOf(wrap);
    };
  }, [reducedMotion]);

  // Entrance choreography: curtain lift, then meta → badge → type → actions.
  useIsomorphicLayoutEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    registerGsap();
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });

      timeline
        .from(
          "[data-hero-meta] > *",
          { y: 14, autoAlpha: 0, duration: 0.9, stagger: 0.1 },
          0.5,
        )
        .from(
          "[data-hero-badge]",
          { autoAlpha: 0, scale: 0.86, duration: 1.1 },
          0.75,
        )
        .from(
          "[data-hero-lower]",
          { y: 26, autoAlpha: 0, duration: 1.05 },
          0.95,
        )
        .from(
          "[data-hero-bar] > *",
          { y: 12, autoAlpha: 0, duration: 0.8, stagger: 0.08 },
          1.2,
        );

      // Type drifts up gently as the hero scrolls away.
      gsap.to("[data-hero-type]", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <>
      <section
        id="top"
        ref={sectionRef}
        aria-labelledby="hero-heading"
        className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-[var(--header-height)]"
      >
        {/* ---------- Background plate ---------- */}
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div ref={imageWrapRef} className="absolute inset-[-2%]">
            <div ref={plateRef} className="absolute inset-0 will-change-transform">
              <Image
                src="/images/hero-studio.jpg"
                alt=""
                fill
                priority
                quality={86}
                sizes="100vw"
                className="object-cover object-[62%_48%]"
              />
            </div>
          </div>
          <div className="absolute inset-0 bg-ink/25" />
          <div className="absolute inset-0 bg-[linear-gradient(96deg,rgba(5,6,4,0.88)_0%,rgba(5,6,4,0.62)_32%,rgba(5,6,4,0.12)_64%,rgba(5,6,4,0)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/5 to-ink/30" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        </div>

        {/* Signature inset hairline frame with lime corner ticks */}
        <div className="frame" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-[clamp(0.5rem,1vw,0.9rem)] z-30 hidden sm:block"
          aria-hidden="true"
        >
          <span className="absolute -left-px -top-px size-2.5 border-l border-t border-lime" />
          <span className="absolute -right-px -top-px size-2.5 border-r border-t border-lime" />
          <span className="absolute -bottom-px -left-px size-2.5 border-b border-l border-lime" />
          <span className="absolute -bottom-px -right-px size-2.5 border-b border-r border-lime" />
        </div>

        {/* Entrance curtain */}
        <div className="hero-veil pointer-events-none absolute inset-0 z-20 bg-ink" aria-hidden="true" />

        <div className="shell relative z-10 flex flex-1 flex-col pb-5 pt-5 md:pt-7">
          {/* ---------- Top meta row ---------- */}
          <div data-hero-meta className="flex items-start justify-between gap-6">
            <p className="meta flex items-center gap-2.5 text-bone/70">
              <span className="status-dot size-1.5 rounded-full bg-flare" aria-hidden="true" />
              Digital technology &amp; creative studio
            </p>

            <div className="flex items-center gap-5 text-right">
              <p className="meta hidden items-center gap-2 sm:flex">
                <span>{site.location}</span>
                <span className="text-bone/40" aria-hidden="true">
                  /
                </span>
                <span className="tabular-nums text-bone/70">
                  {time ?? "—:—"} IST
                </span>
              </p>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="meta group flex items-center gap-1.5 text-bone/70 transition-colors hover:text-bone"
              >
                <span className="hidden md:inline">Instagram</span>
                <span className="md:hidden">IG</span>
                <ArrowUpRight
                  className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* ---------- Headline, first half ---------- */}
          <div className="mt-8 md:mt-10 lg:mt-12">
            <h1 id="hero-heading" className="sr-only">
              We turn ideas into digital experiences.
            </h1>
            <div aria-hidden="true" data-hero-type>
              <RevealText
                as="p"
                trigger="load"
                delay={0.72}
                duration={1.1}
                stagger={0.07}
                text={"WE TURN\n~IDEAS~"}
                className="display-hero text-bone"
              />
            </div>
          </div>

          {/* Circular wordmark — centred over the portal on wide screens */}
          <div
            data-hero-badge
            className="pointer-events-none absolute left-[21%] top-[46%] hidden -translate-x-1/2 -translate-y-1/2 xl:block"
            aria-hidden="true"
          >
            <CircularBadge
              text="FROM IDEA TO IMPACT · SANKALP GLOBAL TECHNOLOGIES · "
              className="text-bone/70"
              size={128}
            />
          </div>

          <div className="flex-1" />

          {/* ---------- Lower composition ---------- */}
          <div className="grid items-end gap-9 pt-10 lg:grid-cols-12 lg:gap-6 lg:pt-16">
            {/* Supporting copy + actions */}
            <div className="order-2 flex max-w-[26rem] flex-col gap-6 lg:order-1 lg:col-span-5" data-hero-lower>
              <span className="h-px w-14 bg-bone/30" aria-hidden="true" />
              <p className="text-[0.95rem] leading-[1.65] text-bone/75 md:text-base">
                We build innovative digital experiences, powerful websites and creative solutions
                that help businesses grow.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Magnetic strength={0.14}>
                  <Button
                    size="lg"
                    variant="primary"
                    href="/#work"
                    icon="none"
                    onClick={(event) => navigate(event, "/#work")}
                  >
                    Explore Our Work
                  </Button>
                </Magnetic>
                <Magnetic strength={0.14}>
                  <Button
                    size="lg"
                    variant="secondary"
                    href="/#contact"
                    icon="none"
                    onClick={(event) => navigate(event, "/#contact")}
                  >
                    Let&apos;s Talk
                  </Button>
                </Magnetic>
                <button
                  type="button"
                  onClick={() => navigate(undefined, "/#about")}
                  aria-label="Scroll to the about section"
                  className="group flex size-[3.15rem] items-center justify-center rounded-full border border-bone/25 text-bone/80 transition-all duration-500 hover:border-bone hover:bg-bone hover:text-ink"
                >
                  <ArrowDown
                    className="size-4 transition-transform duration-500 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Headline, second half — mirrored to the opposite corner */}
            <div
              className="order-1 text-left lg:order-2 lg:col-span-7 lg:col-start-6 lg:text-right"
              aria-hidden="true"
            >
              <RevealText
                as="p"
                trigger="load"
                delay={0.9}
                duration={1.15}
                stagger={0.075}
                text={"INTO DIGITAL\nEXPERIENCES."}
                className="display-hero-sm text-bone"
              />
            </div>
          </div>

          {/* ---------- Bottom hairline bar ---------- */}
          <div
            data-hero-bar
            className="mt-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-bone/15 pt-4 lg:mt-12"
          >
            <button
              type="button"
              onClick={() => navigate(undefined, "/#about")}
              className="group flex items-center gap-3 text-left"
            >
              <span
                className="flex h-6 w-4 items-start justify-center border border-bone/30"
                aria-hidden="true"
              >
                <span className="mt-1 block h-1.5 w-px animate-bounce bg-bone/70" />
              </span>
              <span className="meta text-bone/75 transition-colors group-hover:text-bone">
                Scroll down
              </span>
            </button>

            <div className="flex items-center gap-5">
              <p className="meta hidden text-bone/55 sm:block">{site.tagline}</p>
              <span className="hidden h-3 w-px bg-bone/20 sm:block" aria-hidden="true" />
              <p className="meta text-bone/75">To start the journey</p>
            </div>

            <button
              type="button"
              onClick={() => navigate(undefined, "/#contact")}
              className="group hidden items-center gap-2 lg:flex"
            >
              <span className="meta text-bone/75 transition-colors group-hover:text-bone">
                Book a call
              </span>
              <ArrowRight
                className="size-3.5 text-bone/60 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>

      {/* ---------- Discipline ticker ---------- */}
      <div className="relative border-y border-bone/10 bg-obsidian py-3.5">
        <Marquee
          items={[...services.map((service) => service.title), "From Idea to Impact"]}
          duration={58}
          itemClassName="text-[0.6rem] font-medium uppercase tracking-[0.22em] text-bone/55"
        />
      </div>
    </>
  );
}
