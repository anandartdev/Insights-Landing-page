import { Reveal } from "@/components/motion/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHead } from "@/components/ui/SectionHead";
import { FAQ } from "@/lib/content";

/** Answers still marked TBC stay off the page (and out of the search snippet) until confirmed. */
const ITEMS = FAQ.items.filter((it) => !("tbc" in it && it.tbc));

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ITEMS.map((it) => ({
    "@type": "Question",
    name: it.q,
    acceptedAnswer: { "@type": "Answer", text: it.a },
  })),
};

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-h" className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)] lg:self-start">
          <SectionHead id="faq-h" eyebrow={FAQ.eyebrow} title={FAQ.title} className="!mb-0" />
        </div>
        <Reveal stagger={false}>
          <Accordion
            name="faq"
            items={ITEMS.map((it, i) => ({
              id: `faq-${i}`,
              title: it.q,
              content: <p className="t-body text-muted-5">{it.a}</p>,
            }))}
          />
        </Reveal>
      </div>
      <script
        type="application/ld+json"
        // Static content from content.ts, not user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}
