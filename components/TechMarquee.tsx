import { marqueeItems } from "@/data/portfolio";

/** Decorative, endlessly scrolling strip of technologies. Pauses on hover. */
export default function TechMarquee() {
  // Two copies per half, so the -50% loop never runs short on ultrawide screens.
  const row = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mr-10 inline-flex items-center gap-10 font-mono text-sm text-muted"
          >
            <span className="h-1 w-1 rounded-full bg-accent" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
