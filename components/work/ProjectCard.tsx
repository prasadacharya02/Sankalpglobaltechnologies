"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  /** Featured cards get a wider aspect ratio and larger type. */
  featured?: boolean;
  index?: number;
  className?: string;
};

export function ProjectCard({ project, featured = false, index = 0, className }: ProjectCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: Math.min(index * 0.06, 0.24) }}
      className={cn("group relative", className)}
    >
      <Link
        href={`/work/${project.slug}`}
        className="block focus-visible:outline-none"
        aria-label={`${project.title} — ${project.subtitle}`}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-charcoal",
            featured ? "aspect-[16/10] md:aspect-[16/8]" : "aspect-[16/11]",
          )}
        >
          <ParallaxImage
            src={project.cover}
            alt={project.coverAlt}
            className="absolute inset-0 size-full"
            imageClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.18]"
            sizes={featured ? "(max-width: 1024px) 100vw, 90vw" : "(max-width: 768px) 100vw, 50vw"}
            strength={featured ? 5 : 4}
          />

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-70"
            aria-hidden="true"
          />

          {/* Top meta */}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 md:p-5">
            <span className="glass rounded-full px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-white/80">
              {project.category}
            </span>
            <div className="flex items-center gap-2">
              {project.isConcept ? (
                <span className="rounded-full border border-lime/30 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-lime">
                  Concept
                </span>
              ) : null}
              <span className="rounded-full bg-ink/60 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-white/65 backdrop-blur-sm">
                {project.year}
              </span>
            </div>
          </div>

          {/* Hover CTA */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-6">
            <span className="max-w-[70%] text-[0.62rem] font-semibold uppercase leading-relaxed tracking-[0.2em] text-white/65">
              {project.subtitle}
            </span>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-ink/40 text-white backdrop-blur-md transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-[0.55rem] text-ash">
                {project.client} — {project.year}
              </p>
              <h3
                className={cn(
                  "mt-2 font-display uppercase leading-[0.95] tracking-tight text-white transition-colors duration-500 group-hover:text-lime",
                  featured ? "text-3xl md:text-4xl" : "text-2xl md:text-[1.75rem]",
                )}
              >
                {project.title}
              </h3>
            </div>
            <span className="mt-1 hidden shrink-0 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-lime opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block">
              View project
            </span>
          </div>

          <p className="max-w-xl text-[0.85rem] leading-relaxed text-fog">{project.summary}</p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-white/10 px-2 py-1 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-white/60 transition-colors duration-500 group-hover:border-white/20 group-hover:text-white/65"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
