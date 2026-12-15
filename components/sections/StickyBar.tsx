"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { CONTACT, STICKY } from "@/lib/content";
import { openTalkPanel } from "@/lib/track";

const CELL =
  "flex min-h-12 flex-1 items-center justify-center gap-2 text-[15px] font-semibold transition-colors duration-200";

/** Run `cb(isIntersecting)` for the element matching `selector`. */
function useInView(selector: string, options: IntersectionObserverInit, cb: (inView: boolean) => void) {
  useEffect(() => {
    const el = document.querySelector(selector);
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => cb(entry.isIntersecting), options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- observer set up once
  }, [selector]);
}

/**
 * Mobile: fixed bottom CTA bar (hidden while the contact form is on screen).
 * Desktop: floating WhatsApp button that appears once the hero is scrolled past.
 */
export function StickyBar() {
  const [formInView, setFormInView] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useInView("#lead-form", { threshold: 0.15 }, setFormInView);
  useInView("#top", { threshold: 0.35 }, (heroVisible) => setPastHero(!heroVisible));

  const onProposal = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    openTalkPanel("sticky_bar");
  };

  return (
    <>
      <nav
        aria-label="Quick contact"
        aria-hidden={formInView || undefined}
        inert={formInView || undefined}
        className={
          "fixed inset-x-0 bottom-0 z-40 flex border-t border-hairline bg-ink pb-[env(safe-area-inset-bottom)] transition-transform duration-[420ms] ease-out-expo md:hidden " +
          (formInView ? "translate-y-full" : "translate-y-0")
        }
      >
        <a href={CONTACT.phoneHref} className={CELL + " border-r border-hairline text-paper active:bg-ink-4"}>
          <PhoneIcon /> {STICKY.call}
        </a>
        <a href={CONTACT.whatsappHref} target="_blank" rel="noopener" className={CELL + " border-r border-hairline text-paper active:bg-ink-4"}>
          <WhatsAppIcon /> {STICKY.whatsapp}
        </a>
        <a href="#contact" onClick={onProposal} className={CELL + " bg-accent text-ink active:bg-accent-deep"}>
          {STICKY.proposal}
        </a>
      </nav>

      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        tabIndex={pastHero ? undefined : -1}
        aria-hidden={pastHero ? undefined : true}
        className={
          "ping-ring fixed bottom-8 right-8 z-40 hidden size-14 items-center justify-center rounded-full border border-hairline-strong bg-ink-3 text-paper transition-[opacity,transform,background-color,border-color] duration-[420ms] ease-out-expo hover:border-paper hover:bg-ink-4 md:flex " +
          (pastHero ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0")
        }
      >
        <WhatsAppIcon size={24} />
        <span className="ping-dot absolute right-1 top-1" aria-hidden="true" />
      </a>
    </>
  );
}
