import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/LineReveal";
import { WorkGrid } from "@/components/work/WorkGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects and concept studies from Sankalp Global Technologies — platforms, brands, mobile products and AI interfaces.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work | Sankalp Global Technologies",
    description:
      "Selected projects and concept studies across web platforms, branding, product design and AI.",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <section className="relative overflow-hidden py-16 md:py-24">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(70%_100%_at_50%_-20%,rgba(226,205,171,0.12),transparent_65%)]"
          aria-hidden="true"
        />
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-ash">
              <li>
                <Link href="/" className="transition-colors hover:text-lime">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-bone/80" aria-current="page">
                Work
              </li>
            </ol>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="meta text-bone/75">
                Project archive — {String(projects.length).padStart(2, "0")} entries
              </p>
              <RevealText
                as="h1"
                trigger="load"
                delay={0.1}
                text={"SELECTED ~WORK~."}
                className="display-lg mt-5 uppercase text-bone"
                stagger={0.08}
              />
            </div>
            <div className="lg:col-span-4">
              <LineReveal className="max-w-sm text-sm leading-relaxed text-fog">
                Concept studies and builds spanning platforms, identities, mobile products and AI
                interfaces. Filter by discipline to see the range.
              </LineReveal>
              <Link
                href="/#contact"
                className="group mt-6 inline-flex items-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-bone"
              >
                Start a project
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <WorkGrid className="mt-14" />
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
