"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { navItems, site, socials } from "@/lib/site";
import { InstagramIcon, LogoMark } from "@/components/ui/Icons";
import { useSmoothScroll } from "@/lib/hooks/use-smooth-scroll";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  onNavigate: (event: React.MouseEvent<HTMLElement>, href: string) => void;
};

const panel = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] as const },
  },
  exit: {
    clipPath: "inset(0 0 100% 0)",
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const },
  },
};

const list = {
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.18 } },
  hidden: {},
  exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
};

const item = {
  hidden: { y: "110%" },
  visible: { y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
  exit: { y: "110%", transition: { duration: 0.3 } },
};

export function MobileMenu({ open, onClose, onNavigate }: MobileMenuProps) {
  const { stop, start } = useSmoothScroll();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    stop();
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    }, 240);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      start();
      window.clearTimeout(timer);
    };
  }, [open, onClose, stop, start]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          className="grain fixed inset-0 z-[65] bg-obsidian lg:hidden"
          variants={panel}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div
            className="pointer-events-none absolute -right-24 top-1/4 size-[28rem] rounded-full bg-lime/10 blur-[110px]"
            aria-hidden="true"
          />

          <div className="relative flex h-[76px] items-center justify-between px-[var(--page-x)]">
            <Link
              href="/"
              onClick={(event) => {
                onNavigate(event, "/#top");
                onClose();
              }}
              className="flex items-center gap-3"
              aria-label={`${site.name} — home`}
            >
              <LogoMark className="size-9 text-white" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[0.95rem] font-medium uppercase tracking-[0.2em] text-white">
                  Sankalp
                </span>
                <span className="mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.32em] text-fog">
                  Global Technologies
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-lime/60 hover:text-lime"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex h-[calc(100%_-_76px)] flex-col justify-between gap-8 overflow-y-auto pb-8 pt-4">
            <nav aria-label="Mobile" className="shell">
              <motion.ul variants={list} initial="hidden" animate="visible" exit="exit">
                {navItems.map((navItem) => (
                  <li key={navItem.href} className="overflow-hidden border-b border-white/8">
                    <motion.div variants={item}>
                      <Link
                        href={navItem.href}
                        onClick={(event) => {
                          onNavigate(
                            event,
                            navItem.sectionId === "top" ? "/#top" : navItem.href,
                          );
                          onClose();
                        }}
                        className="group flex items-baseline justify-between gap-4 py-4"
                      >
                        <span className="font-display text-[clamp(2rem,9vw,3.2rem)] font-medium uppercase leading-[0.95] tracking-[-0.04em] text-white transition-colors group-hover:text-lime">
                          {navItem.label}
                        </span>
                        <span className="eyebrow text-ash transition-colors group-hover:text-lime">
                          {String(navItems.indexOf(navItem) + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </motion.ul>
            </nav>

            <motion.div
              className="shell flex flex-col gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <div className="hairline" />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="eyebrow text-lime">{site.tagline}</span>
                  <a href={`mailto:${site.email}`} className="link-line text-sm text-white/80">
                    {site.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={socials[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${site.instagramHandle}`}
                    className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime/60 hover:text-lime"
                  >
                    <InstagramIcon className="size-4" />
                  </a>
                  <div className="flex items-center gap-2 text-white/60">
                    <LogoMark className="size-8" />
                    <ArrowUpRight className="size-3.5 text-lime" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
