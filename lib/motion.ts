"use client";

/**
 * Single source for every animation on the page.
 * Components import gsap from here (never from "gsap" directly) so plugin
 * registration happens exactly once and the reduced-motion gate is shared.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** Durations in seconds. Reveals are slow-medium; UI feedback is fast. */
export const DUR = {
  fast: 0.2,
  med: 0.42,
  slow: 0.8,
  maskLine: 0.9,
  chars: 0.6,
  countUp: 1.4,
  rotateHold: 2.2,
} as const;

export const EASE = {
  /** Matches CSS --ease-out: cubic-bezier(.16,1,.3,1) */
  out: "expo.out",
  reveal: "power3.inOut",
  count: "power2.out",
} as const;

export const STAGGER = {
  lines: 0.09,
  chars: 0.015,
  children: 0.08,
} as const;

/** Default reveal distance in px. */
export const RISE = 24;
/** Max children animated per stagger group (§3.8). */
export const MAX_STAGGER_CHILDREN = 8;
/** Delay between the last masked line landing and the accent-mark wipe. */
export const MARK_DELAY = 0.25;

/** Default ScrollTrigger start for reveals. */
export const REVEAL_START = "top 85%";
/** Same line as REVEAL_START, for IntersectionObserver (bottom 15% of the viewport excluded). */
export const REVEAL_ROOT_MARGIN = "0px 0px -15% 0px";

/**
 * Run `cb` once when `el` reaches the reveal line. Used instead of a
 * ScrollTrigger per element so page load doesn't pay for ~25 layout
 * measurements (and SplitText runs only for headings the reader reaches).
 * Returns a cleanup function.
 */
export function whenNear(el: Element, cb: () => void, rootMargin = REVEAL_ROOT_MARGIN) {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        cb();
      }
    },
    { rootMargin },
  );
  io.observe(el);
  return () => io.disconnect();
}

export const MQ = {
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
} as const;

/**
 * Run `setup` only when the user allows motion. Under reduced motion nothing
 * runs and the server-rendered final state stays on screen.
 * Returns the matchMedia instance; call `.revert()` on cleanup
 * (useGSAP does this automatically when used inside its callback).
 */
export function withMotion(setup: (ctx: gsap.Context) => void | (() => void)) {
  const mm = gsap.matchMedia();
  mm.add(MQ.motionOk, (ctx) => setup(ctx));
  return mm;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia(MQ.reduced).matches;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
