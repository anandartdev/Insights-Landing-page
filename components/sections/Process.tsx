"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { PROCESS } from "@/lib/content";
import { MQ, ScrollTrigger, gsap, useGSAP } from "@/lib/motion";

/**
 * Four steps on a line. Horizontal from lg, vertical below.
 * On scroll an accent line draws along the track (scrubbed) and each step's
 * number and marker turn accent as the line reaches it.
 */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const list = listRef.current;
      if (!list) return;
      const fill = list.querySelector<HTMLElement>("[data-fill]")!;
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", list);
      const markers = steps.map((s) => s.querySelector<HTMLElement>("[data-marker]")!);

      const mm = gsap.matchMedia();
      mm.add({ horizontal: MQ.desktop, motionOk: MQ.motionOk }, (ctx) => {
        const { horizontal, motionOk } = ctx.conditions as { horizontal: boolean; motionOk: boolean };
        if (!motionOk) return;

        // Where along the track each marker sits, as a 0–1 fraction.
        let stops: number[] = [];
        const measure = () => {
          const box = list.getBoundingClientRect();
          const length = horizontal ? box.width : box.height;
          stops = markers.map((m) => {
            const r = m.getBoundingClientRect();
            return horizontal ? (r.left - box.left) / length : (r.top - box.top) / length;
          });
        };

        gsap.set(fill, horizontal ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 });
        const st = ScrollTrigger.create({
          trigger: list,
          start: "top 70%",
          end: "bottom 55%",
          scrub: 0.6,
          onRefresh: measure,
          animation: gsap.to(fill, { [horizontal ? "scaleX" : "scaleY"]: 1, ease: "none" }),
          onUpdate: (self) => {
            steps.forEach((step, i) => step.classList.toggle("is-reached", self.progress >= stops[i] - 0.001));
          },
        });
        measure();

        return () => {
          st.kill();
          steps.forEach((s) => s.classList.remove("is-reached"));
        };
      });
    },
    { scope: listRef },
  );

  return (
    <section id="process" aria-labelledby="process-h" className="section">
      <div className="container-page">
        <SectionHead id="process-h" eyebrow={PROCESS.eyebrow} title={PROCESS.title} />

        <ol ref={listRef} className="relative grid gap-12 pl-12 lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-16">
          {/* Track + accent fill: vertical on mobile, horizontal on desktop */}
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-hairline-strong lg:inset-x-0 lg:bottom-auto lg:left-0 lg:top-[7px] lg:h-px lg:w-auto" />
          <span
            data-fill=""
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-px origin-top scale-y-0 bg-accent lg:inset-x-0 lg:bottom-auto lg:left-0 lg:top-[7px] lg:h-px lg:w-auto lg:origin-left lg:scale-x-0 lg:scale-y-100 motion-reduce:scale-0"
          />

          {PROCESS.steps.map((s, i) => (
            <li key={s.name} data-step="" className="group relative">
              <span
                data-marker=""
                aria-hidden="true"
                className="absolute -left-12 top-1 size-[15px] border border-hairline-strong bg-ink transition-colors duration-[420ms] group-[.is-reached]:border-accent group-[.is-reached]:bg-accent lg:-top-16 lg:left-0"
              />
              <p className="font-display text-[48px] font-bold leading-none tracking-[-0.04em] text-muted-4 transition-colors duration-[420ms] group-[.is-reached]:text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="t-h3 mt-4">{s.name}</h3>
              <p className="t-body mt-2 text-muted-5">{s.body}</p>
            </li>
          ))}
        </ol>

        {/* Removes the "what happens if I fill this in?" doubt right before the contact form */}
        <div className="mt-16 flex flex-col items-start gap-6 border-t border-hairline pt-8 md:flex-row md:items-center md:justify-between">
          <p className="t-lead max-w-[52ch] text-paper">{PROCESS.next}</p>
          <Button variant="accent" arrow href="#contact" className="shrink-0">
            {PROCESS.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
