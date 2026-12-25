import { ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/LineReveal";
import { CircularBadge } from "@/components/ui/CircularBadge";
import { Button } from "@/components/ui/Button";
import { DifferentiatorIcon } from "@/components/ui/Icons";
import { differentiators } from "@/lib/content";
import { site } from "@/lib/site";

export function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden border-t border-bone/10 py-20 md:py-28 lg:py-36">
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-bone/10 to-transparent"
        aria-hidden="true"
      />

      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Sticky intro */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-bone/35" aria-hidden="true" />
              <p className="meta text-bone/80">03 — Why Sankalp</p>
            </div>

            <RevealText
              as="h2"
              text={"WHY TEAMS\nCHOOSE *US*."}
              className="display-lg mt-6 uppercase text-bone"
              stagger={0.07}
            />

            <LineReveal className="mt-6 max-w-sm text-sm leading-relaxed text-fog">
              We are small on purpose. The people you meet in the first call are the people
              designing and shipping your product.
            </LineReveal>

            <div className="mt-10 flex items-center gap-6">
              <CircularBadge
                text="FROM IDEA TO IMPACT · SANKALP GLOBAL TECHNOLOGIES · "
                className="text-bone/60"
                size={136}
              />
              <div>
                <p className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-ash">
                  Direct line
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="link-line mt-2 inline-block text-sm text-bone transition-colors hover:text-lime"
                >
                  {site.email}
                </a>
                <p className="mt-4 text-[0.62rem] uppercase tracking-[0.18em] text-ash">
                  {site.location}
                </p>
              </div>
            </div>

            <Button className="mt-10" variant="secondary" href={`mailto:${site.email}`} external>
              Email the studio
            </Button>
          </div>
        </div>

        {/* Reasons */}
        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
            {differentiators.map((item) => (
              <li key={item.id} className="group relative">
                <div className="relative overflow-hidden border-t border-bone/12 py-7 transition-colors duration-500 group-hover:border-bone/40">
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-full origin-top scale-y-0 bg-gradient-to-b from-bone/[0.05] to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex size-10 items-center justify-center rounded-full border border-bone/15 text-bone/70 transition-all duration-500 group-hover:border-bone/45 group-hover:text-bone">
                      <DifferentiatorIcon name={item.icon} className="size-[18px]" />
                    </span>
                    <span className="font-display text-[0.62rem] tabular-nums tracking-[0.2em] text-bone/55">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="relative mt-6 flex items-start justify-between gap-3 font-display text-[1.25rem] font-normal leading-[1.05] tracking-[-0.02em] text-bone">
                    {item.title}
                    <ArrowUpRight
                      className="mt-1 size-4 shrink-0 -translate-y-1 text-bone/70 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="relative mt-2.5 text-[0.84rem] leading-relaxed text-ash transition-colors duration-500 group-hover:text-fog">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-bone/10 pt-6">
            <p className="max-w-md text-[0.8rem] leading-relaxed text-ash">
              Every engagement starts with a short, honest conversation about what success looks
              like — and whether we are the right team to build it.
            </p>
            <Button href="/#contact" variant="primary">
              Let&apos;s talk
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
