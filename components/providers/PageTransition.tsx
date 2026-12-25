"use client";

import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import { useIsomorphicLayoutEffect } from "@/lib/hooks/use-isomorphic-layout-effect";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

/**
 * Enter-only route transition. Opacity only — a transform or filter on this
 * wrapper would break `position: fixed` GSAP pinning further down the tree.
 *
 * The wrapper is always a plain <div>, so the server and the client render
 * identical markup. (It previously returned a Fragment under
 * `prefers-reduced-motion`, while the server always rendered a motion.div —
 * that element-type difference is a hydration mismatch.)
 *
 * The fade is driven by the Web Animations API, and only after a client-side
 * navigation. The first paint is never faded, so there is no flash of hidden
 * content and nothing to animate before hydration.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const previousPath = useRef(pathname);

  useIsomorphicLayoutEffect(() => {
    const navigated = previousPath.current !== pathname;
    previousPath.current = pathname;

    const element = wrapperRef.current;
    if (!navigated || !element || reducedMotion) return;
    // Older browsers without Element.animate simply skip the fade.
    if (typeof element.animate !== "function") return;

    const animation = element.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 480,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    });

    return () => animation.cancel();
  }, [pathname, reducedMotion]);

  return <div ref={wrapperRef}>{children}</div>;
}
