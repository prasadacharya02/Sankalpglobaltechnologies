"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Enter-only route transition. Opacity only — a transform or filter on this
 * wrapper would break `position: fixed` GSAP pinning further down the tree.
 *
 * The first render is always fully visible (no content hidden before
 * hydration); subsequent navigations fade in.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const previousPath = useRef(pathname);
  const hasNavigated = previousPath.current !== pathname;

  useEffect(() => {
    previousPath.current = pathname;
  }, [pathname]);

  if (reducedMotion) return <>{children}</>;

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: hasNavigated ? 0 : 1 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
