import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ClientLogo } from "@/components/ui/ClientLogo";
import { SectionHead } from "@/components/ui/SectionHead";
import { WORK } from "@/lib/content";
import { ReelSlider } from "./ReelSlider";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-h" className="section">
      <div className="container-page">
        <SectionHead id="work-h" eyebrow={WORK.eyebrow} title={WORK.title} />
      </div>

      <ReelSlider reels={[...WORK.reels]} />

      <div className="container-page mt-16 md:mt-24">
        <Reveal as="ul" className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {WORK.cases.map((c) => (
            <li key={c.client} className="group flex flex-col bg-ink p-6 md:p-8">
              <ClientLogo src={c.logo} name={c.client} size={64} />
              <h3 className="t-h3 mt-8 text-balance">{c.client}</h3>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services">
                {c.tags.map((t) => (
                  <li key={t} className="border border-hairline-strong px-3 py-1 text-[13px] text-muted-5">
                    {t}
                  </li>
                ))}
              </ul>
              <dl className="mt-auto flex gap-8 pt-8 text-[13px]">
                <div>
                  <dt className="text-muted-4">Years</dt>
                  <dd className="mt-1 font-semibold text-paper">{c.years}</dd>
                </div>
                <div>
                  <dt className="text-muted-4">Projects</dt>
                  <dd className="mt-1 font-semibold text-paper">TBC</dd>
                </div>
              </dl>
            </li>
          ))}
        </Reveal>

        <div className="mt-12 flex justify-center">
          <Button variant="accent" size="lg" arrow href="#contact">
            {WORK.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
