import { marqueeItems } from "@/data/portfolio";

/** Decorative, endlessly scrolling strip of technologies. Pauses on hover. */
export default function TechMarquee() {
  const row = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-line bg-card/40 py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mr-4 inline-flex items-center gap-2.5 rounded-full border border-line bg-bg/60 px-4 py-1.5 font-mono text-sm text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-accent to-accent2" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
