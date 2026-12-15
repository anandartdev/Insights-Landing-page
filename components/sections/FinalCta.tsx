import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Marked } from "@/components/ui/SectionHead";
import { RevealText } from "@/components/motion/RevealText";
import { CONTACT, FINAL_CTA } from "@/lib/content";

export function FinalCta() {
  return (
    <section aria-labelledby="final-h" className="section bg-ink-0">
      <div className="container-page flex flex-col items-center py-12 text-center md:py-24">
        <RevealText as="h2" id="final-h" className="t-h2 max-w-[22ch]">
          <Marked text={FINAL_CTA.title} />
        </RevealText>
        <div className="mt-12 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <Button variant="accent" size="lg" arrow href="#contact">
            {FINAL_CTA.primary}
          </Button>
          <Button variant="outline" size="lg" dot icon={<WhatsAppIcon />} href={CONTACT.whatsappHref} target="_blank" rel="noopener">
            {FINAL_CTA.secondary}
          </Button>
        </div>
      </div>
    </section>
  );
}
