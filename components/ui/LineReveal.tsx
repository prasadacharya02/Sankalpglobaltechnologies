"use client";

import React, { useEffect, useRef } from "react";
import { gsap, registerGsap, SplitText } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

export type LineRevealProps = {
  children: React.ReactNode;
  as?: "p" | "div" | "blockquote";
  className?: string;
  /** Seconds between lines. */
  stagger?: number;
  start?: string;
};

/**
 * Line-by-line reveal powered by GSAP SplitText.
 * Re-splits automatically on resize / font load (`autoSplit`), and reverts cleanly.
 */
export function LineReveal({
  children,
  as = "p",
  className,
  stagger = 0.09,
  start = "top 85%",
}: LineRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    registerGsap();

    let split: SplitText | null = null;
    const context = gsap.context(() => {
      split = SplitText.create(element, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        linesClass: "split-line",
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1,
            stagger,
            ease: "power4.out",
            scrollTrigger: { trigger: element, start, once: true },
          }),
      });
    }, element);

    return () => {
      context.revert();
      split?.revert();
      split = null;
    };
  }, [reducedMotion, stagger, start]);

  return React.createElement(as, { ref, className }, children);
}
