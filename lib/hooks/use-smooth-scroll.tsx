"use client";

import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

type SmoothScrollContextValue = {
  /** Scroll to a selector, element, or absolute pixel offset. */
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number; immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
  isReady: boolean;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    registerGsap();
    if (reducedMotion) {
      // Respect the OS preference: native scrolling, no RAF loop.
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      syncTouch: false,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    setIsReady(true);

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    // Recalculate pinned sections once webfonts have settled.
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      gsap.ticker.remove(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      setIsReady(false);
    };
  }, [reducedMotion]);

  // Handle route changes: reset scroll, refresh triggers, honour hash links.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    const isFirstRender = previousPath.current === null;
    previousPath.current = pathname;

    const lenis = lenisRef.current;
    const hash = typeof window !== "undefined" ? window.location.hash : "";

    const timeout = window.setTimeout(() => {
      if (hash) {
        const element = document.querySelector<HTMLElement>(hash);
        if (element) {
          if (lenis) lenis.scrollTo(element, { offset: -88, immediate: isFirstRender });
          else element.scrollIntoView({ behavior: "auto", block: "start" });
        }
      } else if (!isFirstRender && lenis) {
        lenis.scrollTo(0, { immediate: true });
      }
      ScrollTrigger.refresh();
    }, isFirstRender ? 120 : 260);

    return () => window.clearTimeout(timeout);
  }, [pathname]);

  const scrollTo = useCallback<SmoothScrollContextValue["scrollTo"]>((target, options) => {
    const lenis = lenisRef.current;
    if (!lenis) {
      if (typeof target === "string" && target.startsWith("#")) {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      }
      return;
    }
    lenis.scrollTo(target, {
      offset: options?.offset ?? -80,
      immediate: options?.immediate,
    });
  }, []);

  const stop = useCallback(() => lenisRef.current?.stop(), []);
  const start = useCallback(() => lenisRef.current?.start(), []);

  const value = useMemo(
    () => ({ scrollTo, stop, start, isReady }),
    [scrollTo, stop, start, isReady],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error("useSmoothScroll must be used inside SmoothScrollProvider");
  }
  return context;
}

/**
 * Returns a click handler that scrolls to in-page sections on the current route,
 * and performs a normal Next.js navigation when the target lives on another page.
 */
export function useSectionNavigation() {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();

  return useCallback(
    (event: React.MouseEvent<HTMLElement> | undefined, href: string) => {
      const hashIndex = href.indexOf("#");
      const isHome = pathname === "/";

      if (hashIndex !== -1) {
        const hash = href.slice(hashIndex);
        if (isHome || href.startsWith("#")) {
          event?.preventDefault();
          const element = document.querySelector<HTMLElement>(hash);
          if (element) scrollTo(element, { offset: -88 });
          else if (hash === "#top") scrollTo(0, { offset: 0 });
          return;
        }
        // Coming from another route: let Next navigate, the provider handles the hash.
        return;
      }

      if (href.startsWith("/")) {
        event?.preventDefault();
        router.push(href);
      }
    },
    [pathname, router, scrollTo],
  );
}
