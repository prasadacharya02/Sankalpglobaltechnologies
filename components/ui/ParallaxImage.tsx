"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** How far the image travels, in percent of its own height. */
  strength?: number;
  quality?: number;
  /** Wipe the frame open as it enters the viewport. */
  reveal?: boolean;
};

/** Scroll-linked vertical parallax around a Next.js Image. */
export function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  strength = 7,
  quality = 82,
  reveal = true,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image || reducedMotion) return;

    registerGsap();

    const context = gsap.context(() => {
      gsap.fromTo(
        image,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      // Cinematic clip reveal on first entry. Never leaves a hidden frame
      // behind: the tween only runs when the image is already in view.
      if (reveal) {
        gsap.fromTo(
          container,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            ease: "expo.out",
            scrollTrigger: {
              trigger: container,
              start: "top 92%",
              once: true,
            },
          },
        );
      }
    }, container);

    return () => context.revert();
  }, [reducedMotion, strength, reveal]);

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      <Image
        ref={imageRef}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className={cn("scale-[1.12] object-cover", imageClassName)}
      />
    </div>
  );
}
