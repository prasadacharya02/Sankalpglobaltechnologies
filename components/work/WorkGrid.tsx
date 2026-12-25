"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projectCategories, projects, type ProjectFilter } from "@/lib/projects";
import { cn } from "@/lib/utils";

type WorkGridProps = {
  /** Show the category filter row. */
  withFilters?: boolean;
  /** Limit the number of projects rendered (home page teaser). */
  limit?: number;
  className?: string;
};

export function WorkGrid({ withFilters = true, limit, className }: WorkGridProps) {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visibleProjects = useMemo(() => {
    const filtered =
      filter === "All" ? projects : projects.filter((project) => project.category === filter);
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }, [filter, limit]);

  return (
    <div className={className}>
      {withFilters ? (
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-bone/10 py-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const active = filter === category;
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((project) => project.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={active}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full border px-3.5 py-2 text-[0.6rem] font-medium uppercase tracking-[0.16em] transition-all duration-500",
                    active
                      ? "border-bone bg-bone text-ink"
                      : "border-bone/15 text-bone/55 hover:border-bone/35 hover:text-bone",
                  )}
                >
                  {category}
                  <span
                    className={cn(
                      "text-[0.55rem] tabular-nums",
                      active ? "text-ink/60" : "text-bone/60",
                    )}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-[0.58rem] font-medium uppercase tracking-[0.2em] text-ash" aria-live="polite">
            {String(visibleProjects.length).padStart(2, "0")} projects
          </p>
        </div>
      ) : null}

      <motion.div
        key={filter}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:[&>*:nth-child(even)]:mt-16"
      >
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            featured={index === 0}
            className={index === 0 ? "md:col-span-2" : undefined}
          />
        ))}
      </motion.div>

      {visibleProjects.length === 0 ? (
        <p className="mt-16 text-center text-sm text-fog">
          No projects in this category yet — new work is on the way.
        </p>
      ) : null}
    </div>
  );
}
