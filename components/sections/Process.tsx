"use client";

import { useEffect, useRef } from "react";
import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/LineReveal";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { processSteps } from "@/lib/content";

/**
 * Process — a scroll-driven vertical timeline.
 * The lime rail fills as the section is read, and each phase lights up
 * while it occupies the viewport.
 */
export function Process() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const line = lineRef.current;
    const list = listRef.current;
    if (!wrapper || !line || !list || reducedMotion) return;

    registerGsap();

    const items = Array.from(list.querySelectorAll<HTMLLIElement>("[data-step]"));
    const context = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );

      items.forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 62%",
          end: "bottom 42%",
          onToggle: (self) => item.classList.toggle("is-active", self.isActive),
        });
      });
    }, wrapper);

    return () => {
      items.forEach((item) => item.classList.remove("is-active"));
      context.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-white/8 bg-obsidian py-24 md:py-32 lg:py-40"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[40rem] w-px -translate-x-1/2 bg-gradient-to-b from-lime/25 to-transparent"
        aria-hidden="true"
      />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lime">05 — Process</p>
            <RevealText
              as="h2"
              text={"FROM FIRST CALL\nTO *LAUNCH*."}
              className="display-lg mt-4 uppercase text-white"
              stagger={0.06}
            />
          </div>

          <div className="lg:col-span-5">
            <LineReveal className="max-w-md text-sm leading-relaxed text-fog">
              Six phases, no mystery. You always know what is happening this week, what is next
              and what is waiting on you.
            </LineReveal>
            <div className="mt-6 flex flex-wrap gap-8">
              <div>
                <p className="font-display text-2xl text-white">06</p>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.18em] text-ash">Phases</p>
              </div>
              <div>
                <p className="font-display text-2xl text-white">06–10</p>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.18em] text-ash">
                  Typical weeks
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-white">Weekly</p>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.18em] text-ash">
                  Progress demos
                </p>
              </div>
            </div>
          </div>
        </div>

        <div ref={wrapperRef} className="relative mt-16 md:mt-24">
          {/* Rail */}
          <div
            className="absolute bottom-0 left-[7px] top-2 w-px bg-white/10 lg:left-[41.666%]"
            aria-hidden="true"
          >
            <div
              ref={lineRef}
              className="h-full w-px origin-top scale-y-0 bg-gradient-to-b from-lime via-lime to-mint"
            />
          </div>

          <ol ref={listRef} className="space-y-0">
            {processSteps.map((step) => (
              <li
                key={step.id}
                data-step
                className="group relative grid gap-6 py-10 pl-10 transition-colors duration-500 lg:grid-cols-12 lg:gap-12 lg:py-14 lg:pl-0 [&.is-active_.rail-dot]:border-lime [&.is-active_.rail-dot]:bg-lime [&.is-active_.step-index]:text-lime [&.is-active_.step-title]:text-white [&.is-active_.step-title]:translate-x-1 [&.is-active_.step-body]:opacity-100"
              >
                {/* Dot on the rail */}
                <span
                  className="rail-dot absolute left-[7px] top-[3.1rem] size-[15px] -translate-x-1/2 rounded-full border border-white/30 bg-obsidian transition-all duration-500 lg:left-[41.666%] lg:top-[4.4rem]"
                  aria-hidden="true"
                />

                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-4">
                    <span className="step-index font-display text-xs tabular-nums tracking-[0.2em] text-white/55 transition-colors duration-500">
                      {step.index}
                    </span>
                    <span className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ash">
                      {step.timing}
                    </span>
                  </div>
                  <h3 className="step-title mt-3 font-display text-[1.9rem] uppercase leading-none tracking-tight text-white/70 transition-all duration-500 md:text-[2.4rem]">
                    {step.title}
                  </h3>
                </div>

                <div className="step-body opacity-80 transition-opacity duration-500 lg:col-span-6 lg:col-start-7 lg:pl-10">
                  <p className="text-sm leading-relaxed text-fog md:text-[0.95rem]">
                    {step.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {step.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-white/55"
                      >
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
