import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  /** Seconds for a full loop. */
  duration?: number;
  direction?: "normal" | "reverse";
  className?: string;
  itemClassName?: string;
  separator?: React.ReactNode;
};

/** CSS-driven infinite marquee — duplicated track for a seamless loop. */
export function Marquee({
  items,
  duration = 38,
  direction = "normal",
  className,
  itemClassName,
  separator,
}: MarqueeProps) {
  const track = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center">
          <span className={cn("whitespace-nowrap", itemClassName)}>{item}</span>
          <span className="mx-6 inline-flex shrink-0 items-center text-lime/70 md:mx-9" aria-hidden="true">
            {separator ?? (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1" />
              </svg>
            )}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("marquee overflow-hidden", className)}>
      <div
        className="marquee-track"
        data-direction={direction}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
