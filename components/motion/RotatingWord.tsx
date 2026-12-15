"use client";

import { useRef } from "react";
import { DUR, MQ, gsap, useGSAP } from "@/lib/motion";

const SWAP_DURATION = 0.6;
/** Let the hero headline land before the first swap. */
const START_DELAY = 1.6;

/**
 * Word slot that cycles through `words` with a vertical mask slide.
 * Every word sits in the same grid cell, so the slot is always as wide as
 * the longest word and the line never reflows. Pauses while the tab is hidden.
 * Screen readers get the full list once instead of a changing word.
 */
export function RotatingWord({ words, className = "" }: { words: readonly string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        const items = gsap.utils.toArray<HTMLElement>(".rw-item", ref.current);
        if (items.length < 2) return;
        gsap.set(items, { yPercent: 110, autoAlpha: 1 });
        gsap.set(items[0], { yPercent: 0 });

        const tl = gsap.timeline({ repeat: -1, delay: START_DELAY });
        items.forEach((current, i) => {
          const next = items[(i + 1) % items.length];
          tl.to(current, { yPercent: -110, duration: SWAP_DURATION, ease: "expo.inOut" }, `+=${DUR.rotateHold}`)
            .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: SWAP_DURATION, ease: "expo.inOut", immediateRender: false }, "<");
        });

        const onVisibility = () => (document.hidden ? tl.pause() : tl.resume());
        document.addEventListener("visibilitychange", onVisibility);
        return () => document.removeEventListener("visibilitychange", onVisibility);
      });
    },
    { scope: ref },
  );

  const spoken = words.length > 1 ? `${words.slice(0, -1).join(", ")} and ${words.at(-1)}` : words[0];

  return (
    <span ref={ref} className={"relative inline-grid overflow-hidden text-left align-bottom " + className}>
      <span className="sr-only">{spoken}</span>
      {words.map((w, i) => (
        <span key={w} aria-hidden="true" className={"rw-item [grid-area:1/1] " + (i === 0 ? "" : "invisible")}>
          {w}
        </span>
      ))}
    </span>
  );
}
