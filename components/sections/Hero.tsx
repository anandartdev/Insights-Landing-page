import { BgVideo } from "@/components/media/BgVideo";
import { RotatingWord } from "@/components/motion/RotatingWord";
import { Button } from "@/components/ui/Button";
import { ClientLogo } from "@/components/ui/ClientLogo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { CLIENTS, CONTACT, HERO } from "@/lib/content";
import { MEDIA } from "@/lib/media";
import { HeroHeadline } from "./HeroHeadline";
import { HeroMark } from "./HeroMark";
import { LeadForm } from "./LeadForm";

/** Load choreography (seconds): badge → headline chars → copy & CTAs → proof. */
const T = { badge: 0, headline: 0.1, copy: 0.5, proof: 0.8 } as const;
/** CSS entrance delay (see .hero-in in globals.css). */
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-h"
      className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-ink-0 pt-[var(--nav-h)]"
    >
      {/* Background video: grayscale + 70% ink-0 overlay */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {MEDIA.hero.ready ? (
          <BgVideo mp4={MEDIA.hero.mp4} webm={MEDIA.hero.webm} poster={MEDIA.hero.poster} priority />
        ) : null}
        <div className="absolute inset-0 bg-ink-0/70" />
      </div>

      {/* Copy left, lead form right from lg; stacked and centred below that (form under the copy) */}
      <div className="container-page flex flex-1 flex-col items-center justify-center gap-10 pb-12 pt-8 text-center md:gap-12 md:py-16 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center lg:gap-16 lg:text-left">
        {/* At lg the headline shares the row with the form, so it steps down to stay on two lines */}
        <div className="flex w-full flex-col items-center lg:items-start lg:[&_#hero-h]:text-[clamp(3rem,5.4vw,5.5rem)]">
          {/* The logo's H in the accent colour, above the badge */}
          <HeroMark className="hero-in mb-4 w-10 md:mb-6 md:w-14 lg:w-16 [@media(max-height:760px)]:w-11" style={d(T.badge)} />
          <div className="hero-in mb-6 md:mb-8" style={d(T.badge)}>
            <p className="bg-paper px-3 py-2 text-[13px] font-semibold uppercase leading-none tracking-[0.12em] text-ink">
              {HERO.badge}
            </p>
          </div>

          <HeroHeadline delay={T.headline} />

          <div className="flex w-full flex-col items-center lg:items-start">
            <p className="hero-in t-lead mt-6 text-balance md:mt-8" style={d(T.copy)}>
              {HERO.sublinePrefix} <RotatingWord words={HERO.rotatingWords} className="font-semibold text-paper" />
            </p>

            <ul className="hero-in mt-6 hidden flex-wrap sm:flex justify-center gap-x-6 gap-y-2 lg:justify-start" style={d(T.copy + 0.08)} aria-label="What we do">
              {HERO.tags.map((t) => (
                <li key={t} className="t-eyebrow text-muted-5">
                  [ {t} ]
                </li>
              ))}
            </ul>

            <div className="hero-in mt-12 hidden w-full flex-col items-stretch justify-center gap-3 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-4 lg:justify-start" style={d(T.copy + 0.16)}>
              <Button variant="outline" size="lg" dot icon={<WhatsAppIcon />} href={CONTACT.whatsappHref} target="_blank" rel="noopener">
                {HERO.secondaryCta}
              </Button>
            </div>
          </div>
        </div>

        {/* The ad's conversion point: visible on load from lg, right under the copy on phones */}
        <div id="hero-lead" className="hero-in w-full max-w-[440px] border border-hairline bg-ink-2/90 p-6 text-left backdrop-blur-sm md:p-8" style={d(T.copy + 0.24)}>
          <h2 className="t-h3 mb-2">{HERO.form.title}</h2>
          <p className="mb-6 text-[15px] leading-snug text-muted-5">{HERO.form.intro}</p>
          <LeadForm variant="hero" idPrefix="hero" />
        </div>
      </div>

      {/* Proof strip */}
      <div className="hero-in border-t border-hairline" style={d(T.proof)}>
        <div className="container-page flex flex-col gap-6 py-6 lg:flex-row lg:items-center lg:justify-between">
          <dl className="grid grid-cols-3 gap-4 md:gap-12">
            {HERO.proof.map((p) => (
              <div key={p.label} className="flex flex-col gap-1">
                <dt className="sr-only">{p.label}</dt>
                <dd className="text-[28px] font-bold leading-none tracking-[-0.02em] text-accent">{p.value}</dd>
                <dd aria-hidden="true" className="text-[13px] leading-snug text-muted-4">
                  {p.label}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="hidden flex-wrap items-center gap-3 md:flex md:pr-24" aria-label="Some of our clients">
            {/* One logo per brand (the four Arena centres share a mark, so show one) */}
            {CLIENTS.filter((c) => !/Arena Animation (Thiruvananthapuram|Koramangala|Kannur)/.test(c.name))
              .slice(0, 6)
              .map((c) =>
                MEDIA.clientLogos.ready && c.logo ? (
                  <li key={c.name} className="group">
                    <ClientLogo src={c.logo} name={c.name} size={40} />
                  </li>
                ) : (
                  <li key={c.name} className="flex h-8 items-center border border-hairline px-3 text-[12px] text-muted-4">
                    <span className="max-w-[14ch] truncate">{c.name}</span>
                  </li>
                ),
              )}
          </ul>
        </div>
      </div>
    </section>
  );
}
