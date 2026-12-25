import { Marquee } from "@/components/ui/Marquee";

/**
 * A single bold lime ribbon used as punctuation between dark sections.
 * Keeps the palette disciplined: one solid accent moment per page.
 */
export function AccentRibbon() {
  return (
    <div className="relative overflow-hidden border-y border-lime/30 bg-lime py-4 text-ink">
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
        itemClassName="font-display text-[0.8rem] font-medium uppercase tracking-[0.2em] md:text-sm"
        separator={<span className="inline-block size-1.5 rounded-full bg-ink/50" />}
      />
    </div>
  );
}
