"use client";

import { useRef } from "react";
import { DUR, EASE, MQ, gsap, useGSAP, whenNear } from "@/lib/motion";

/**
 * Counts 0 → value when it enters the viewport. The final number is
 * server-rendered, so crawlers, no-JS and reduced-motion users see it as-is.
 */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        const counter = { n: 0 };
        const render = () => (el.textContent = `${Math.round(counter.n)}${suffix}`);
        render();
        const tween = gsap.to(counter, { n: value, duration: DUR.countUp, ease: EASE.count, onUpdate: render, paused: true });
        const stop = whenNear(el, () => tween.play());
        return () => {
          stop();
          el.textContent = `${value}${suffix}`;
        };
      });
    },
    { scope: ref },
  );

  return (
    // tabular-nums keeps the width steady while digits change
    <span ref={ref} className={"tabular-nums " + (className ?? "")}>
      {value}
      {suffix}
    </span>
  );
}
