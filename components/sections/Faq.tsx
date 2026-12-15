import { Reveal } from "@/components/motion/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHead } from "@/components/ui/SectionHead";
import { FAQ } from "@/lib/content";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.items.map((it) => ({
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
            items={FAQ.items.map((it, i) => ({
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
