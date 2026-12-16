import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { PAIN } from "@/lib/content";

/** The one light section: paper surface, ink text. */
export function PainPoints() {
  return (
    <section aria-labelledby="pain-h" className="section surface-paper !border-t-0">
      <div className="container-page">
        <SectionHead id="pain-h" eyebrow={PAIN.eyebrow} title={PAIN.title} />

        <Reveal as="ol" className="border-t border-hairline-ink">
          {PAIN.points.map((p, i) => (
            <li
              key={p.title}
              className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-hairline-ink py-8 md:gap-x-12 md:py-12 lg:grid-cols-[160px_1fr_1fr] lg:items-baseline"
            >
              {/* Large outlined numeral. Decorative: the <ol> already numbers the list. */}
              <span
                aria-hidden="true"
                className="row-span-2 font-display text-[48px] font-extrabold leading-[0.9] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--ink)] md:text-[96px] lg:row-span-1"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="t-h3">{p.title}</h3>
              <div className="col-start-2 lg:col-start-3">
                <p className="t-body text-muted-1">{p.body}</p>
                <p className="t-body mt-3 text-ink">
                  <span className="font-semibold">How we fix it: </span>
                  {p.fix}
                </p>
              </div>
            </li>
          ))}
        </Reveal>

        <p className="mt-12 max-w-[24ch] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] md:mt-16 md:text-[40px]">
          {PAIN.closing}
        </p>
      </div>
    </section>
  );
}
