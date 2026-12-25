import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/LineReveal";
import { ParallaxImage } from "@/components/ui/ParallaxImage";

/**
 * Full-bleed cinematic break between the services rail and the reasons grid.
 * Adds depth and rhythm to a copy-heavy stretch of the page.
 */
export function ImageBreak() {
  return (
    <section aria-labelledby="standard-heading" className="relative isolate">
      <div className="relative h-[66vh] min-h-[26rem] w-full overflow-hidden border-y border-bone/10">
        <ParallaxImage
          src="/images/detail-silk.jpg"
          alt="Sheer champagne silk caught in still air, lit from behind against a warm dark background"
          className="absolute inset-0 size-full"
          imageClassName="opacity-95"
          sizes="100vw"
          quality={86}
          strength={5}
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-ink/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/70"
          aria-hidden="true"
        />
        <div
          className="grid-lines pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
          aria-hidden="true"
        />

        <div className="shell relative flex h-full flex-col justify-between py-10 md:py-14">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-bone/50" aria-hidden="true" />
              <p className="meta text-bone/75">Our standard</p>
            </div>
            <p className="meta hidden text-bone/60 sm:block">
              Built with intent, not by accident
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <RevealText
              as="h2"
              id="standard-heading"
              text={"DESIGN THAT EARNS TRUST.\nENGINEERING THAT EARNS *TIME*."}
              className="max-w-3xl font-display text-[clamp(1.8rem,3.6vw,3.1rem)] font-medium uppercase leading-[0.98] tracking-[-0.04em] text-bone"
              stagger={0.045}
            />

            <LineReveal className="max-w-xs text-[0.82rem] leading-relaxed text-bone/70 lg:pb-2 lg:text-right">
              Every engagement is led by the people doing the work — no handoffs, no diluted
              vision.
            </LineReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
