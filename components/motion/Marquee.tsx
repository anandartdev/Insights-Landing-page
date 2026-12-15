"use client";

import { useRef, type ReactNode } from "react";
import { MQ, ScrollTrigger, gsap, useGSAP } from "@/lib/motion";

/** Seconds for one full loop at rest. Slow on purpose. */
const LOOP_SECONDS = 40;
/** Scroll velocity (px/s) that maps to +1× speed. */
const VELOCITY_PER_STEP = 600;
/** Upper bound on the velocity boost. */
const MAX_BOOST = 4;

/**
 * Infinite horizontal loop of two identical copies (xPercent 0 → -50).
 * Scroll velocity nudges its speed (clamped), then it eases back to rest.
 * Only runs while on screen; static under reduced motion.
 */
export function Marquee({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        const loop = gsap.to(track.current, { xPercent: -50, duration: LOOP_SECONDS, ease: "none", repeat: -1, paused: true });
        const clampBoost = gsap.utils.clamp(0, MAX_BOOST);

        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
          onUpdate: (self) => {
            const boost = clampBoost(Math.abs(self.getVelocity()) / VELOCITY_PER_STEP);
            gsap.to(loop, { timeScale: 1 + boost, duration: 0.2, overwrite: true, onComplete: () => {
              gsap.to(loop, { timeScale: 1, duration: 1.2, ease: "power2.out" });
            } });
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={"overflow-hidden " + className}>
      <div ref={track} className="flex w-max will-change-transform">
        {children}
        {children}
      </div>
    </div>
  );
}
