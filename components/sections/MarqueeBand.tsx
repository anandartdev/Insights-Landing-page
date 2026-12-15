import { Marquee } from "@/components/motion/Marquee";
import { MARQUEE } from "@/lib/content";

/** The page's only marquee: outlined display text, speed nudged by scroll velocity. */
export function MarqueeBand() {
  const run = MARQUEE.items.flatMap((t) => [t, "✦"]);
  return (
    <div className="border-t border-hairline bg-ink py-8 md:py-12">
      <p className="sr-only">{MARQUEE.srText}</p>
      <div aria-hidden="true">
        <Marquee>
          <span className="flex gap-[0.3em] whitespace-nowrap pr-[0.3em] font-display text-[12vw] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--hairline-strong)]">
            {run.map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </span>
        </Marquee>
      </div>
    </div>
  );
}
