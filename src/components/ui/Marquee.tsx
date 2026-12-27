import type { CSSProperties } from "react";

type MarqueeProps = {
  items: readonly string[];
  /** Seconds for one full loop. */
  duration?: number;
};

/**
 * Decorative issuer ticker (pure CSS animation, duplicated track for a seamless
 * loop). Hidden from assistive technology because every issuer is also named
 * on its credential card.
 */
export function Marquee({ items, duration = 46 }: MarqueeProps) {
  const group = (key: string) => (
    <ul key={key} className="marquee-group">
      {items.map((item, index) => (
        <li
          key={`${key}-${index}`}
          className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9"
        >
          <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/65 sm:text-xs">
            {item}
          </span>
          <span
            className="h-1.5 w-1.5 rotate-45 bg-gradient-to-br from-amber-soft to-amber"
            aria-hidden="true"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-hidden="true"
      className="relative border-y border-paper/10 bg-ink-soft"
    >
      <div className="section-rule absolute inset-x-0 top-0 opacity-50" />
      <div className="mx-auto flex w-full max-w-6xl items-center gap-5 px-4 py-3 sm:px-8 sm:py-3.5 lg:px-10">
        <span className="eyebrow hidden shrink-0 text-[10px] text-paper/55 lg:block">
          Credentials from
        </span>
        <span
          className="hidden h-4 w-px shrink-0 bg-paper/15 lg:block"
          aria-hidden="true"
        />
        <div
          className="marquee min-w-0 flex-1"
          style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
        >
          <div className="marquee-track">
            {group("a")}
            {group("b")}
          </div>
        </div>
      </div>
    </div>
  );
}
