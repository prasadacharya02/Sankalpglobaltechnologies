"use client";

import { useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { useIsomorphicLayoutEffect } from "@/lib/hooks/use-isomorphic-layout-effect";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
};

/** Counts up once when scrolled into view. Renders the final value without JS. */
export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  className,
  duration = 1.8,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (reducedMotion) {
      element.textContent = `${prefix}${value}${suffix}`;
      return;
    }

    registerGsap();
    const counter = { current: 0 };

    const context = gsap.context(() => {
      gsap.to(counter, {
        current: value,
        duration,
        ease: "power2.out",
        snap: { current: 1 },
        scrollTrigger: { trigger: element, start: "top 92%", once: true },
        onUpdate: () => {
          element.textContent = `${prefix}${Math.round(counter.current)}${suffix}`;
        },
        onStart: () => {
          element.textContent = `${prefix}0${suffix}`;
        },
      });
    }, element);

    return () => {
      context.revert();
      element.textContent = `${prefix}${value}${suffix}`;
    };
  }, [value, suffix, prefix, duration, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
