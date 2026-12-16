import { BgVideo } from "@/components/media/BgVideo";
import { RotatingWord } from "@/components/motion/RotatingWord";
import { Button } from "@/components/ui/Button";
import { ClientLogo } from "@/components/ui/ClientLogo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { CLIENTS, CONTACT, HERO } from "@/lib/content";
import { MEDIA } from "@/lib/media";
import { HeroHeadline } from "./HeroHeadline";
import { HeroMark } from "./HeroMark";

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
        ) : (
          <MediaPlaceholder label="hero.mp4 · grayscale" ratio="auto" labelCorner className="h-full w-full !border-0" />
        )}
        <div className="absolute inset-0 bg-ink-0/70" />
      </div>

      {/* Copy left, logo mark right from lg; stacked and centred below that (mark on top) */}
      <div className="container-page flex flex-1 flex-col items-center justify-center py-12 text-center md:py-16 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16 lg:text-left">
        {/* The logo's H in the accent colour. One element, moved by order */}
        <HeroMark
          className="hero-in mb-6 w-[88px] lg:order-2 lg:mb-0 lg:w-[clamp(190px,20vw,290px)] lg:[@media(max-height:760px)]:w-[190px]"
          style={d(T.badge)}
        />

        {/* At lg the headline shares the row with the mark, so it steps down to stay on two lines */}
        <div className="flex w-full flex-col items-center lg:order-1 lg:items-start lg:[&_#hero-h]:text-[clamp(3rem,6.2vw,6.25rem)]">
          <div className="hero-in mb-8" style={d(T.badge)}>
            <p className="bg-paper px-3 py-2 text-[13px] font-semibold uppercase leading-none tracking-[0.12em] text-ink">
              {HERO.badge}
            </p>
          </div>

          <HeroHeadline delay={T.headline} />

          <div className="flex w-full flex-col items-center lg:items-start">
            <p className="hero-in t-lead mt-8 text-balance" style={d(T.copy)}>
              {HERO.sublinePrefix} <RotatingWord words={HERO.rotatingWords} className="font-semibold text-paper" />
            </p>

            <ul className="hero-in mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start" style={d(T.copy + 0.08)} aria-label="What we do">
              {HERO.tags.map((t) => (
                <li key={t} className="t-eyebrow text-muted-5">
                  [ {t} ]
                </li>
              ))}
            </ul>

            <div className="hero-in mt-12 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4 lg:justify-start" style={d(T.copy + 0.16)}>
              <Button variant="accent" size="lg" arrow href="#contact">
                {HERO.primaryCta}
              </Button>
              <Button variant="outline" size="lg" dot icon={<WhatsAppIcon />} href={CONTACT.whatsappHref} target="_blank" rel="noopener">
                {HERO.secondaryCta}
              </Button>
            </div>
          </div>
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

      {/* Scroll cue: hidden on short screens and under reduced motion */}
      <div aria-hidden="true" className="scroll-cue absolute bottom-32 right-[var(--gutter)] hidden flex-col items-center gap-3 lg:flex [@media(max-height:760px)]:hidden">
        <span className="t-eyebrow [writing-mode:vertical-rl]">{HERO.scrollCue}</span>
        <span className="relative h-16 w-px bg-hairline-strong">
          <span className="scroll-cue-dot absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full bg-paper" />
        </span>
      </div>
    </section>
  );
}
