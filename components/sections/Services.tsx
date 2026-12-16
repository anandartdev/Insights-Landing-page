import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHead } from "@/components/ui/SectionHead";
import { SERVICES } from "@/lib/content";
import { MEDIA } from "@/lib/media";

/** Pillar cards: a sticky stack on desktop, plain stacked cards on mobile. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-h" className="section relative isolate overflow-clip bg-ink-2">
      {/* Background video behind the heading: 20% opacity, grayscale (once the file exists) */}
      {MEDIA.servicesBg.ready && (
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[480px] opacity-20">
          <MediaPlaceholder label="services-bg.mp4" ratio="auto" labelCorner className="h-full w-full !border-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink-2" />
        </div>
      )}

      <div className="container-page">
        <SectionHead id="services-h" eyebrow={SERVICES.eyebrow} title={SERVICES.title} />

        <ol className="flex flex-col gap-6">
          {SERVICES.pillars.map((p, i) => (
            <li
              key={p.id}
              id={`service-${p.id}`}
              // Sticky stack: each card pins and the next slides over it. Only on
              // desktop screens tall enough to show a whole card (>= 760px).
              style={{ "--stack-i": i } as React.CSSProperties}
              className="grid overflow-hidden border border-hairline bg-ink-3 lg:grid-cols-2 [@media(min-width:1024px)_and_(min-height:760px)]:sticky [@media(min-width:1024px)_and_(min-height:760px)]:top-[calc(var(--nav-h)+24px+var(--stack-i)*16px)]"
            >
              <div className="flex flex-col p-6 md:p-12">
                <p className="t-eyebrow mb-6">[ {String(i + 1).padStart(2, "0")} / {String(SERVICES.pillars.length).padStart(2, "0")} ]</p>
                <h3 className="font-display text-[40px] font-bold leading-none tracking-[-0.03em] [font-variation-settings:'opsz'_32] md:text-[56px]">
                  {p.name}
                </h3>
                <p className="t-lead mt-3">{p.tagline}</p>

                <ul className="mt-8 border-t border-hairline">
                  {p.items.map((item) => (
                    <li key={item.name} className="flex gap-3 border-b border-hairline py-3">
                      <ArrowUpRight className="mt-1.5 shrink-0 text-accent" />
                      <span>
                        <span className="block text-[17px] font-semibold text-paper">{item.name}</span>
                        <span className="mt-0.5 block text-[15px] leading-snug text-muted-5">{item.benefit}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 lg:mt-auto lg:pt-12">
                  <Button variant="outline" arrow href="#contact">
                    {SERVICES.cta}
                  </Button>
                </div>
              </div>
              <div className="relative aspect-[4/3] border-t border-hairline lg:aspect-auto lg:border-l lg:border-t-0">
                {MEDIA.covers.ready ? (
                  <Image
                    src={p.cover}
                    alt={p.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <MediaPlaceholder label={p.cover.split("/").pop()!} ratio="4 / 3" className="h-full w-full !border-0" />
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
