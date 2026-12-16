import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { CONTACT, FOOTER } from "@/lib/content";
import { asset } from "@/lib/base-path";

const SOCIAL = [
  { label: "Instagram", href: CONTACT.social.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: CONTACT.social.linkedin, Icon: LinkedInIcon },
  { label: "Facebook", href: CONTACT.social.facebook, Icon: FacebookIcon },
];

const LINK = "inline-flex min-h-11 items-center text-muted-5 transition-colors duration-200 hover:text-paper";

export function Footer() {
  return (
    // Extra bottom padding on mobile so the fixed CTA bar never covers content
    <footer className="border-t border-hairline bg-ink-0 pb-24 md:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo className="h-10" />
          <p className="t-body mt-4 text-muted-4">{FOOTER.line}</p>
        </div>

        <address className="flex flex-col not-italic">
          <a href={`mailto:${CONTACT.email}`} className={LINK}>
            {CONTACT.email}
          </a>
          <a href={CONTACT.phoneHref} className={LINK}>
            {CONTACT.phoneDisplay}
          </a>
        </address>

        <ul className="flex gap-2 md:justify-end" aria-label="Social media">
          {SOCIAL.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={`${label} (opens in a new tab)`}
                className="flex size-11 items-center justify-center border border-hairline text-muted-5 transition-colors duration-200 hover:border-paper hover:text-paper"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-hairline">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6 text-[13px] text-muted-4">
          <p>{FOOTER.copyright}</p>
          {/* Plain <a>: next/link would add router code to the main page for one footer link */}
          <a href={asset("/privacy/")} className={LINK + " text-[13px] text-muted-4"}>
            {FOOTER.privacy}
          </a>
        </div>
      </div>
    </footer>
  );
}
