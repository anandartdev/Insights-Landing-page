import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHead } from "@/components/ui/SectionHead";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { SERVICES, TESTIMONIALS, WHY } from "@/lib/content";

const DISCIPLINES = SERVICES.pillars.flatMap((p) => p.items);

function PanelText({ heading, body }: { heading: string; body?: string }) {
  return (
    <div>
      <p className="t-h3">{heading}</p>
      {body && <p className="t-body mt-4 text-muted-5">{body}</p>}
    </div>
  );
}

function panelFor(id: string): React.ReactNode {
  const tab = WHY.tabs.find((t) => t.id === id)!;
  switch (id) {
    case "founders":
      return (
        <div className="grid gap-8 md:grid-cols-[1fr_280px] md:gap-16">
          <PanelText heading={tab.heading} body={tab.body} />
          <MediaPlaceholder label="founders.webp" ratio="4 / 5" />
        </div>
      );
    case "testimonials":
      return (
        <ul className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) =>
            t ? (
              <li key={i} className="border border-hairline bg-ink-3 p-6">
                <figure>
                  <blockquote className="text-[19px] leading-[1.45] text-paper">
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="t-eyebrow mt-6">
                    {t.name} · {t.company}
                  </figcaption>
                </figure>
              </li>
            ) : (
              <li key={i} aria-hidden="true" className="border border-dashed border-hairline-strong p-6 font-mono text-[13px] text-muted-4">
                Testimonial slot {i + 1}: to be supplied
              </li>
            ),
          )}
        </ul>
      );
    case "team":
      return (
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <PanelText heading={tab.heading} body={tab.body} />
          <ol className="grid grid-cols-1 border-t border-hairline sm:grid-cols-2 sm:gap-x-8">
            {DISCIPLINES.map((d, i) => (
              <li key={d} className="flex gap-4 border-b border-hairline py-3 text-[15px]">
                <span className="w-6 text-muted-4">{String(i + 1).padStart(2, "0")}</span>
                {d}
              </li>
            ))}
          </ol>
        </div>
      );
    case "industries":
      return (
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <PanelText heading={tab.heading} />
          <ul className="flex flex-wrap gap-3">
            {("list" in tab ? tab.list : []).map((x) => (
              <li key={x} className="border border-hairline-strong px-4 py-2 text-[15px] text-muted-5">
                {x}
              </li>
            ))}
          </ul>
        </div>
      );
    default:
      return null;
  }
}

export function WhyUs() {
  const items: TabItem[] = WHY.tabs.map((t) => ({ id: t.id, label: t.label, content: panelFor(t.id) }));

  return (
    <section id="why" aria-labelledby="why-h" className="section bg-ink-2">
      <div className="container-page">
        <SectionHead id="why-h" eyebrow={WHY.eyebrow} title={WHY.title} />

        <Tabs items={items} label="Why choose Insights Marketers" idPrefix="why" />

        {/* Stats count up on entry; final numbers are in the HTML. */}
        <Reveal as="dl" className="mt-16 grid grid-cols-2 gap-px border border-hairline bg-hairline md:mt-24 md:grid-cols-4">
          {WHY.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-2 bg-ink-2 p-6 md:p-8">
              <dt className="t-eyebrow">{s.label}</dt>
              <dd className="font-display text-[56px] font-bold leading-none tracking-[-0.04em] text-accent md:text-[80px]">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
