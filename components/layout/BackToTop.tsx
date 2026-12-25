"use client";

import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/lib/hooks/use-smooth-scroll";

export function BackToTop() {
  const { scrollTo } = useSmoothScroll();

  return (
    <button
      type="button"
      onClick={() => scrollTo(0, { offset: 0 })}
      className="group flex items-center gap-3 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-bone/60 transition-colors hover:text-bone"
      aria-label="Back to top of page"
    >
      <span className="flex size-10 items-center justify-center rounded-full border border-bone/20 transition-all duration-500 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
        <ArrowUp className="size-4" aria-hidden="true" />
      </span>
      Back to top
    </button>
  );
}
