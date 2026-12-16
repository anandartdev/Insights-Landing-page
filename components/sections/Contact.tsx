import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { MEDIA } from "@/lib/media";
import { SectionHead } from "@/components/ui/SectionHead";
import { CONTACT, CONTACT_SECTION } from "@/lib/content";
import { LeadForm } from "./LeadForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="section bg-ink-2">
      <div className="container-page grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <SectionHead id="contact-h" eyebrow={CONTACT_SECTION.eyebrow} title={CONTACT_SECTION.title} className="!mb-6">
            <p className="t-lead mt-6 max-w-[40ch]">{CONTACT_SECTION.intro}</p>
          </SectionHead>

          {/* Founder card */}
          <div
            className={
              "mt-12 border border-hairline bg-ink-3 " +
              (MEDIA.founders.ready ? "grid grid-cols-[120px_1fr] items-center gap-6 p-4 sm:grid-cols-[160px_1fr]" : "p-6")
            }
          >
            {MEDIA.founders.ready && <MediaPlaceholder label="founders" ratio="4 / 5" />}
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-paper">
                <span className="ping-dot" aria-hidden="true" />
                {CONTACT_SECTION.online}
              </p>
              <p className="mt-4 text-[19px] font-semibold leading-snug tracking-[-0.01em]">{CONTACT_SECTION.founders}</p>
              <p className="mt-1 text-[15px] text-muted-4">{CONTACT_SECTION.foundersRole}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" dot icon={<WhatsAppIcon />} href={CONTACT.whatsappHref} target="_blank" rel="noopener">
              WhatsApp
            </Button>
            <Button variant="outline" icon={<PhoneIcon />} href={CONTACT.phoneHref}>
              {CONTACT.phoneDisplay}
            </Button>
          </div>
        </div>

        <Reveal stagger={false}>
          <LeadForm />
        </Reveal>
      </div>
    </section>
  );
}
