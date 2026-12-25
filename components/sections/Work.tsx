import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/LineReveal";
import { WorkGrid } from "@/components/work/WorkGrid";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden border-t border-bone/10 py-20 md:py-28 lg:py-36">
      <div
        className="pointer-events-none absolute right-[-10%] top-1/4 size-[34rem] rounded-full bg-lime/[0.05] blur-[150px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="meta text-bone/80">04 — Selected Work</p>
            <RevealText
              as="h2"
              text={"WORK THAT\nEARNS ~ATTENTION~."}
              className="display-lg mt-5 uppercase text-bone"
              stagger={0.06}
            />
          </div>

          <div className="lg:col-span-4">
            <LineReveal className="max-w-sm text-sm leading-relaxed text-fog">
              Concept studies and product builds across brands, platforms and AI. Each one starts
              with a business problem and ends with something people can use.
            </LineReveal>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Button href="/work" variant="secondary" icon="arrow-right">
                  All projects
                </Button>
              </Magnetic>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-bone"
              >
                Start yours
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        <WorkGrid className="mt-12 md:mt-16" />

        <p className="mt-14 max-w-2xl text-[0.68rem] leading-relaxed text-ash">
          Projects marked “Concept” are self-initiated studies used to explore a problem space.
          Client case studies are published once approval is in place.
        </p>
      </div>
    </section>
  );
}
