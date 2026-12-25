import { Marquee } from "@/components/ui/Marquee";

/**
 * A single bold lime ribbon used as punctuation between dark sections.
 * Keeps the palette disciplined: one solid accent moment per page.
 */
export function AccentRibbon() {
  return (
    <div className="relative overflow-hidden border-y border-bone/20 bg-lime py-3.5 text-ink">
      <Marquee
        items={[
          "From Idea to Impact",
          "Strategy",
          "Design",
          "Engineering",
          "AI",
          "Cloud",
          "Security",
          "Growth",
        ]}
        duration={46}
        itemClassName="font-display text-[0.7rem] font-medium uppercase tracking-[0.24em] md:text-[0.78rem]"
        separator={<span className="inline-block size-1 rounded-full bg-ink/45" />}
      />
    </div>
  );
}
