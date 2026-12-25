import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-white/8 py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_100%_at_50%_120%,rgba(201,255,61,0.12),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="shell relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <RevealText
          as="h2"
          text={"HAVE SOMETHING\nIN *MIND*?"}
          className="display-sm uppercase text-white"
          stagger={0.06}
        />
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-sm text-sm leading-relaxed text-fog">
            Tell us about the product, brand or platform you want to build. We will tell you
            honestly how we would approach it.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <Button href="/#contact" variant="primary" size="lg">
                Start a conversation
              </Button>
            </Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="link-line text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/70 hover:text-lime"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
