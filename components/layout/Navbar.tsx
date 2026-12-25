"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { LogoMark } from "@/components/ui/Icons";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { navItems, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useSectionNavigation } from "@/lib/hooks/use-smooth-scroll";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const pathname = usePathname();
  const navigate = useSectionNavigation();

  // Glass background once the hero starts leaving.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Track which home section is currently in view.
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["about", "services", "why-us", "work", "process", "contact"]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
        if (window.scrollY < 200) setActiveSection("top");
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.05, 0.25, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = useCallback(
    (sectionId?: string) => {
      if (!sectionId) return false;
      if (pathname.startsWith("/work")) return sectionId === "work";
      if (pathname !== "/") return false;
      if (sectionId === "top") return activeSection === "top";
      return activeSection === sectionId;
    },
    [activeSection, pathname],
  );

  return (
    <>
      <ScrollProgress />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-[background-color,backdrop-filter,border-color,height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled
            ? "border-b border-white/8 bg-ink/70 backdrop-blur-xl supports-[backdrop-filter]:bg-ink/55"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <Link
            href="/"
            onClick={(event) => navigate(event, "/#top")}
            className="group flex items-center gap-3"
            aria-label={`${site.name} — home`}
          >
            <LogoMark className="size-9 text-white transition-transform duration-500 group-hover:rotate-[8deg]" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[0.95rem] font-medium uppercase tracking-[0.2em] text-white">
                Sankalp
              </span>
              <span className="mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.32em] text-fog">
                Global Technologies
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) =>
                  navigate(event, item.sectionId === "top" ? "/#top" : item.href)
                }
                aria-current={isActive(item.sectionId) ? "page" : undefined}
                data-cursor="hover"
                className={cn(
                  "group relative flex items-center gap-2 px-3.5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors",
                  isActive(item.sectionId) ? "text-lime" : "text-white/65 hover:text-white",
                )}
              >
                <span
                  className={cn(
                    "size-1 rounded-full bg-lime transition-all duration-300",
                    isActive(item.sectionId) ? "scale-100 opacity-100" : "scale-0 opacity-0",
                  )}
                  aria-hidden="true"
                />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-2 xl:flex">
              <span className="status-dot size-1.5 rounded-full bg-lime" aria-hidden="true" />
              <span className="eyebrow text-[0.6rem] text-fog">{site.availability}</span>
            </span>

            <Magnetic className="hidden sm:inline-flex">
              <Button
                variant="primary"
                size="md"
                href="/#contact"
                onClick={(event) => navigate(event, "/#contact")}
                className="!py-2.5 !text-[0.7rem]"
              >
                Let&apos;s Talk
              </Button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-lime/60 hover:text-lime lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span
                className={cn(
                  "absolute h-px w-5 bg-current transition-transform duration-300",
                  open ? "rotate-45" : "-translate-y-1",
                )}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "absolute h-px w-5 bg-current transition-transform duration-300",
                  open ? "-rotate-45" : "translate-y-1",
                )}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} onNavigate={navigate} />
    </>
  );
}
