import { Reveal } from "@/components/motion/Reveal";
import { CLIENTS, LOGO_STRIP, TESTIMONIALS } from "@/lib/content";
import { LogoMarquee } from "./LogoMarquee";

/**
 * Client logos + the Beyond Borders quote.
 * The quote sits here so proof lands in the second mobile screen (§6).
 */
export function LogoStrip() {
  const quote = TESTIMONIALS[0];
  return (
    <section aria-labelledby="clients-h" className="section bg-ink-2">
      <div className="container-page">
        <h2 id="clients-h" className="t-eyebrow mb-8 text-center">
          {LOGO_STRIP.caption}
        </h2>
      </div>

      <LogoMarquee clients={CLIENTS} />

      {quote && (
        <div className="container-page">
          <Reveal as="figure" stagger={false} className="mx-auto mt-12 max-w-[44ch] text-center md:mt-16">
            <blockquote className="text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-paper md:text-[28px]">
              <p>&ldquo;{quote.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="t-eyebrow mt-6">
              {quote.name} · {quote.company}
            </figcaption>
          </Reveal>
        </div>
      )}
    </section>
  );
}
