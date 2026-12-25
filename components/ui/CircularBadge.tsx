"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type CircularBadgeProps = {
  text: string;
  className?: string;
  size?: number;
};

/** Rotating circular wordmark, gently scrubbed by page scroll. */
export function CircularBadge({ text, className, size = 132 }: CircularBadgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    registerGsap();

    const context = gsap.context(() => {
      gsap.to(element, {
        rotate: 220,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, element);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className="size-full">
        <defs>
          <path id="badge-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text
          fill="currentColor"
          fontSize="12.5"
          letterSpacing="4.4"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          <textPath href="#badge-circle" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute size-2.5 rounded-full bg-lime" />
    </div>
  );
}
