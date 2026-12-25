"use client";

import { useMemo, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { useIsomorphicLayoutEffect } from "@/lib/hooks/use-isomorphic-layout-effect";
import { cn } from "@/lib/utils";

type TokenStyle = "plain" | "accent" | "outline";
type Segment = { text: string; style: TokenStyle };
type Word = Segment[];

export type RevealTextProps = {
  /**
   * Copy to reveal. Supports `\n` for hard line breaks, `*phrase*` for the
   * accent style (italic serif, lime) and `~phrase~` for outlined display type.
   * Phrases may span multiple words; punctuation outside the markers stays plain.
   */
  text: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div" | "blockquote";
  className?: string;
  accentClassName?: string;
  outlineClassName?: string;
  /** Seconds between words. */
  stagger?: number;
  duration?: number;
  delay?: number;
  /** ScrollTrigger start position, e.g. "top 85%". */
  start?: string;
  /** Animate on mount (hero) or when scrolled into view. */
  trigger?: "scroll" | "load";
  once?: boolean;
  id?: string;
};

/**
 * Splits a line into words, where each word is a list of styled segments.
 * Markers (`*` accent, `~` outline) can open and close mid-phrase, so
 * "the *best work* yet." styles only "best work".
 */
function parseLine(line: string): Word[] {
  const words: Word[] = [];
  let segments: Segment[] = [];
  let style: TokenStyle = "plain";
  let buffer = "";

  const flushSegment = () => {
    if (buffer) {
      segments.push({ text: buffer, style });
      buffer = "";
    }
  };

  const flushWord = () => {
    flushSegment();
    if (segments.length) words.push(segments);
    segments = [];
  };

  for (const char of line) {
    if (char === "*") {
      flushSegment();
      style = style === "accent" ? "plain" : "accent";
      continue;
    }
    if (char === "~") {
      flushSegment();
      style = style === "outline" ? "plain" : "outline";
      continue;
    }
    if (/\s/.test(char)) {
      flushWord();
      continue;
    }
    buffer += char;
  }

  flushWord();
  return words;
}

function parseText(text: string): Word[][] {
  return text
    .split("\n")
    .map((line) => parseLine(line))
    .filter((line) => line.length > 0);
}

function toPlainText(lines: Word[][]): string {
  return lines
    .map((line) => line.map((word) => word.map((segment) => segment.text).join("")).join(" "))
    .join(" ");
}

/**
 * Word-by-word masked text reveal driven by GSAP.
 * Words are rendered on the server (no layout shift, no JS dependency for content),
 * then masked + animated on the client.
 */
export function RevealText({
  text,
  as = "p",
  className,
  accentClassName = "accent-serif text-lime",
  outlineClassName = "text-outline",
  stagger = 0.045,
  duration = 1,
  delay = 0,
  start = "top 88%",
  trigger = "scroll",
  once = true,
  id,
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const lines = useMemo(() => parseText(text), [text]);
  const plainText = useMemo(() => toPlainText(lines), [lines]);

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const words = element.querySelectorAll<HTMLElement>("[data-reveal-word]");
    if (!words.length) return;

    registerGsap();

    if (reducedMotion) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return;
    }

    const context = gsap.context(() => {
      gsap.set(words, { yPercent: 115, opacity: 1 });

      gsap.to(words, {
        yPercent: 0,
        duration,
        delay: trigger === "load" ? delay : 0,
        stagger,
        ease: "power4.out",
        ...(trigger === "scroll"
          ? {
              scrollTrigger: {
                trigger: element,
                start,
                once,
              },
            }
          : {}),
      });
    }, element);

    return () => context.revert();
  }, [reducedMotion, stagger, duration, delay, start, trigger, once, text]);

  const content = lines.map((line, lineIndex) => (
    <span key={lineIndex} className="block">
      {line.map((word, wordIndex) => (
        <span key={`${lineIndex}-${wordIndex}`}>
          <span className="reveal-line">
            <span data-reveal-word className="reveal-word">
              {word.map((segment, segmentIndex) =>
                segment.style === "accent" ? (
                  <span key={segmentIndex} className={cn(accentClassName)}>
                    {segment.text}
                  </span>
                ) : segment.style === "outline" ? (
                  <span key={segmentIndex} className={cn(outlineClassName)}>
                    {segment.text}
                  </span>
                ) : (
                  <span key={segmentIndex}>{segment.text}</span>
                ),
              )}
            </span>
          </span>
          {wordIndex < line.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  ));

  const ariaLabel = plainText;

  return (
    <>
      {as === "p" ? (
        <p ref={ref as React.Ref<HTMLParagraphElement>} id={id} className={className} aria-label={ariaLabel}>
          {content}
        </p>
      ) : as === "h1" ? (
        <h1 ref={ref as React.Ref<HTMLHeadingElement>} id={id} className={className} aria-label={ariaLabel}>
          {content}
        </h1>
      ) : as === "h2" ? (
        <h2 ref={ref as React.Ref<HTMLHeadingElement>} id={id} className={className} aria-label={ariaLabel}>
          {content}
        </h2>
      ) : as === "h3" ? (
        <h3 ref={ref as React.Ref<HTMLHeadingElement>} id={id} className={className} aria-label={ariaLabel}>
          {content}
        </h3>
      ) : as === "h4" ? (
        <h4 ref={ref as React.Ref<HTMLHeadingElement>} id={id} className={className} aria-label={ariaLabel}>
          {content}
        </h4>
      ) : as === "blockquote" ? (
        <blockquote ref={ref as React.Ref<HTMLQuoteElement>} id={id} className={className} aria-label={ariaLabel}>
          {content}
        </blockquote>
      ) : (
        <div ref={ref as React.Ref<HTMLDivElement>} id={id} className={className} aria-label={ariaLabel}>
          {content}
        </div>
      )}
    </>
  );
}
