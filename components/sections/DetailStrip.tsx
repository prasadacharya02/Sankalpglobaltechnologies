import { ParallaxImage } from "@/components/ui/ParallaxImage";

/**
 * Detail strip — two macro studies of material, light and precision.
 * A quiet, image-led beat between the reasons grid and the work reel.
 */
export function DetailStrip() {
  return (
    <section aria-labelledby="detail-heading" className="relative border-t border-bone/10 py-14 md:py-20">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-bone/10 pb-4">
          <h2 id="detail-heading" className="meta text-bone/75">
            The detail is the design
          </h2>
          <p className="meta text-ash">Materials · Light · Precision</p>
        </div>

        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-12 md:gap-5">
          <figure className="md:col-span-7">
            <ParallaxImage
              src="/images/detail-machined.jpg"
              alt="Macro view of precision-machined gunmetal with a glowing lime light seam along a chamfer"
              className="aspect-[16/11] w-full bg-charcoal"
              sizes="(max-width: 768px) 100vw, 58vw"
              strength={5}
            />
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-bone/10 pt-2.5">
              <span className="meta text-bone/60">01 — Tolerances we design to</span>
              <span className="meta hidden text-ash sm:inline">Engineering</span>
            </figcaption>
          </figure>

          <figure className="md:col-span-5 md:mt-12">
            <ParallaxImage
              src="/images/detail-prism.jpg"
              alt="A glass prism on black stone refracting a narrow lime-green beam into caustic shapes"
              className="aspect-[4/3] w-full bg-charcoal"
              sizes="(max-width: 768px) 100vw, 40vw"
              strength={7}
            />
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-bone/10 pt-2.5">
              <span className="meta text-bone/60">02 — Light as a material</span>
              <span className="meta hidden text-ash sm:inline">Craft</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
