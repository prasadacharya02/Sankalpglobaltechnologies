"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, MoveRight } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { ServiceIcon } from "@/components/ui/Icons";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { useSectionNavigation } from "@/lib/hooks/use-smooth-scroll";
import { services } from "@/lib/services";

/**
 * Services — a pinned, horizontally scrubbed showcase on desktop,
 * and a native snap-scroll carousel on touch devices.
 */
export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const navigate = useSectionNavigation();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reducedMotion) return;

    registerGsap();

    const media = gsap.matchMedia();

    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      // Distance needed so the track's final card lands symmetrically inside the
      // viewport, regardless of how wide the screen is (shell is max-width capped).
      const getDistance = () => {
        const currentX = Number(gsap.getProperty(track, "x")) || 0;
        const baseLeft = track.getBoundingClientRect().left - currentX;
        return Math.max(0, track.scrollWidth + baseLeft * 2 - window.innerWidth);
      };

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance() + window.innerHeight * 0.18}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0.02, self.progress))})`;
            }
            if (counterRef.current) {
              const index = Math.min(
                services.length,
                Math.max(1, Math.round(self.progress * (services.length - 1)) + 1),
              );
              counterRef.current.textContent = String(index).padStart(2, "0");
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "x" });
      };
    });

    return () => media.revert();
  }, [reducedMotion]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-white/8 bg-obsidian py-20 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_15%_0%,rgba(201,255,61,0.07),transparent_60%)]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -top-10 left-0 select-none font-display text-[22vw] uppercase leading-none text-white/[0.02]"
        aria-hidden="true"
      >
        Services
      </span>

      <div className="shell relative flex flex-col gap-8 lg:gap-[clamp(1rem,3vh,2.5rem)]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow text-lime">02 — Services</p>
            <RevealText
              as="h2"
              text={"WHAT WE ~BUILD~."}
              className="display-lg mt-4 uppercase text-white"
              stagger={0.08}
            />
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <p className="max-w-xs text-sm leading-relaxed text-fog">
              Eight disciplines, one team. Engaged individually or combined into a full product
              build.
            </p>
            <Magnetic>
              <Button
                variant="secondary"
                href="/#contact"
                onClick={(event) => navigate(event, "/#contact")}
              >
                Start a project
              </Button>
            </Magnetic>
          </div>
        </div>

        {/* Horizontal showcase */}
        <div className="relative -mx-[var(--page-x)] lg:mx-0">
          <div
            ref={trackRef}
            className="flex w-max snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--page-x)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {services.map((service) => (
              <article
                key={service.id}
                className="group relative flex h-[26rem] w-[78vw] shrink-0 snap-center flex-col justify-between overflow-hidden border border-white/10 bg-gradient-to-br from-charcoal to-obsidian p-6 transition-[border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-lime/40 sm:w-[55vw] md:h-[27rem] md:p-8 lg:h-[clamp(21.5rem,47vh,26rem)] lg:p-6 lg:w-[clamp(19rem,29vw,25rem)]"
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_0%_0%,rgba(201,255,61,0.12),transparent_55%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between">
                  <span className="font-display text-xs tabular-nums tracking-[0.2em] text-lime/80">
                    {service.index}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-white/12 text-white/80 transition-all duration-500 group-hover:border-lime/50 group-hover:text-lime">
                    <ServiceIcon name={service.icon} className="size-5" />
                  </span>
                </div>

                <div className="relative">
                  <h3 className="font-display text-[1.45rem] leading-tight tracking-tight text-white transition-colors duration-500 group-hover:text-lime md:text-[1.6rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[0.82rem] leading-relaxed text-fog md:text-[0.85rem]">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-[0.76rem] text-ash md:text-[0.78rem]">
                        <span className="mt-1.5 h-px w-3 shrink-0 bg-lime/60" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/10 px-2 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-white/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            {/* End card */}
            <div className="flex h-[26rem] w-[78vw] shrink-0 snap-center flex-col justify-between border border-lime/25 bg-lime/[0.04] p-7 sm:w-[55vw] md:h-[27rem] md:p-8 lg:h-[clamp(21.5rem,47vh,26rem)] lg:p-6 lg:w-[clamp(19rem,29vw,25rem)]">
              <span className="font-display text-xs uppercase tracking-[0.24em] text-lime">
                Next step
              </span>
              <div>
                <p className="font-display text-3xl leading-[0.95] tracking-tight text-white">
                  Have something <span className="accent-serif text-lime">in mind?</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-fog">
                  Tell us the problem you are solving. We will come back with a plan, a timeline
                  and an honest scope.
                </p>
                <Button
                  className="mt-6"
                  variant="primary"
                  href="/#contact"
                  onClick={(event) => navigate(event, "/#contact")}
                >
                  Book a conversation
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Progress / hint */}
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-[0.6rem] uppercase tracking-[0.24em] text-ash">
            <MoveRight className="size-4 text-lime lg:hidden" aria-hidden="true" />
            <ArrowRight className="hidden size-4 text-lime lg:block" aria-hidden="true" />
            <span className="lg:hidden">Swipe to explore</span>
            <span className="hidden lg:inline">Scroll to explore</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-display text-[0.65rem] tabular-nums tracking-[0.2em] text-white/70">
              <span ref={counterRef}>01</span>
              <span className="text-ash"> / {String(services.length).padStart(2, "0")}</span>
            </span>
            <span className="relative hidden h-px w-40 overflow-hidden bg-white/12 lg:block" aria-hidden="true">
              <span ref={progressRef} className="absolute inset-0 origin-left scale-x-[0.02] bg-lime" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
