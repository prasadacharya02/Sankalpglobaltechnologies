import { ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/LineReveal";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Marquee } from "@/components/ui/Marquee";
import { coreValues } from "@/lib/content";
import { site } from "@/lib/site";

const stats = [
  { value: 8, suffix: "", label: "Core disciplines" },
  { value: 6, suffix: "", label: "Process phases" },
  { value: 1, suffix: "", label: "Dedicated team" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 size-[30rem] rounded-full bg-lime/[0.05] blur-[140px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        {/* Section header */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="flex items-start gap-4 lg:col-span-3">
            <span className="mt-2 h-px w-10 shrink-0 bg-lime/60" aria-hidden="true" />
            <div>
              <p className="eyebrow text-lime">01 — About</p>
              <p className="mt-3 max-w-[14rem] text-xs leading-relaxed text-ash">
                A studio built on clarity, craft and momentum.
              </p>
            </div>
          </div>

          <div className="lg:col-span-9">
            <RevealText
              as="h2"
              text={"WE ARE *BUILDERS*\nOF WHAT'S ~NEXT~."}
              className="display-lg uppercase text-white"
              stagger={0.06}
            />
          </div>
        </div>

        {/* Body */}
        <div className="mt-16 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Visual */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-white/8" aria-hidden="true" />
              <ParallaxImage
                src="/images/studio.jpg"
                alt="A dark monolith sculpture with a glowing lime seam, standing in a concrete hall"
                className="aspect-[4/5] w-full rounded-[1.6rem] bg-charcoal"
                sizes="(max-width: 1024px) 100vw, 42vw"
                strength={6}
              />
              <div className="pointer-events-none absolute inset-0 rounded-[1.6rem] bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden="true" />

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 md:inset-x-6 md:bottom-6">
                <div>
                  <p className="eyebrow text-[0.55rem] text-lime">Studio philosophy</p>
                  <p className="mt-2 max-w-[16rem] font-display text-lg leading-snug text-white">
                    Ideas are common. Execution is the differentiator.
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-lime" aria-hidden="true" />
              </div>
            </div>

            {/* Counters */}
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/8 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      className="font-display text-3xl text-white md:text-4xl"
                    />
                    <span className="mt-2 block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ash">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Copy */}
          <div className="flex flex-col gap-12 lg:col-span-6 lg:col-start-7">
            <LineReveal className="max-w-2xl text-[1.05rem] leading-relaxed text-white/85 md:text-lg">
              Sankalp Global Technologies is a digital technology and creative solutions company.
              We work where engineering meets design — building websites, brands, mobile apps and
              AI-powered systems that help ambitious businesses grow.
            </LineReveal>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="border-l border-lime/40 pl-5">
                <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-lime">
                  Our vision
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">
                  A world where any ambitious business — wherever it starts — can build with the
                  same quality of technology and design as the best-funded companies on earth.
                </p>
              </div>
              <div className="border-l border-white/15 pl-5">
                <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-white/80">
                  Our mission
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">
                  To turn complex ideas into clear, fast, human digital products — and leave every
                  client with the capability and confidence to keep building.
                </p>
              </div>
            </div>

            {/* Core values */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="eyebrow text-white/70">Core values</h3>
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ash">
                  {String(coreValues.length).padStart(2, "0")} principles
                </span>
              </div>
              <ul className="mt-5 divide-y divide-white/8 border-y border-white/8">
                {coreValues.map((value) => (
                  <li key={value.index}>
                    <div className="group flex cursor-default gap-4 py-5 transition-colors duration-500 hover:bg-white/[0.02] sm:gap-6">
                      <span className="font-display text-xs tabular-nums text-lime/70">
                        {value.index}
                      </span>
                      <div className="flex-1">
                        <p className="font-display text-base uppercase tracking-tight text-white transition-colors group-hover:text-lime">
                          {value.title}
                        </p>
                        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ash transition-colors duration-500 group-hover:text-fog">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Disciplines marquee */}
      <div className="mt-20 border-y border-white/8 py-5 md:mt-28">
        <Marquee
          items={[
            "Strategy",
            "Design",
            "Engineering",
            "Branding",
            "AI",
            "Cloud",
            "Security",
            "Growth",
          ]}
          direction="reverse"
          duration={44}
          itemClassName="text-sm font-medium uppercase tracking-[0.22em] text-white/55"
        />
      </div>

      <div className="shell mt-8 flex flex-wrap items-center justify-between gap-3 text-[0.6rem] uppercase tracking-[0.22em] text-ash">
        <span>{site.name}</span>
        <span>{site.tagline}</span>
      </div>
    </section>
  );
}
