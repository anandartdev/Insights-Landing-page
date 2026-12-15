"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { CONTACT, NAV } from "@/lib/content";
import { openTalkPanel } from "@/lib/track";

/** Scroll distance after which the bar gets its solid background. */
const SOLID_AFTER_PX = 80;

export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > SOLID_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-40 h-[var(--nav-h)] border-b transition-[background-color,border-color] duration-[420ms] ease-out-expo " +
        (solid
          ? "border-hairline bg-ink/85 backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-ink"
          : "border-transparent bg-transparent")
      }
    >
      <div className="container-page flex h-full items-center justify-between gap-6">
        <a href="#top" className="flex min-h-11 items-center" aria-label="Insights Marketers, back to top">
          <Logo className="h-7 md:h-8" />
        </a>

        <nav aria-label="On this page" className="hidden md:block">
          <ul className="flex items-center gap-2">
            {NAV.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex min-h-11 items-center px-3 text-[15px] font-medium text-muted-5 transition-colors duration-200 hover:text-paper"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CONTACT.phoneHref}
            aria-label={`Call ${CONTACT.phoneDisplay}`}
            className="flex size-11 items-center justify-center rounded-pill border border-hairline-strong transition-colors duration-200 hover:border-paper md:hidden"
          >
            <PhoneIcon size={18} />
          </a>
          <Button
            variant="outline"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              openTalkPanel("nav");
            }}
            aria-haspopup="dialog"
            className="!min-h-11 !px-5 text-[14px]"
          >
            {NAV.cta}
          </Button>
        </div>
      </div>
    </header>
  );
}
