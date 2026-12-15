"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import {
  DUR, EASE, MAX_STAGGER_CHILDREN, MQ, RISE, STAGGER,
  gsap, useGSAP, whenNear,
} from "@/lib/motion";

/**
 * The plain default for everything that isn't the signature move:
 * fade and rise 24px, staggered across direct children (max 8 per group).
 */
export function Reveal({
  as: El = "div",
  children,
  className,
  id,
  stagger = true,
  trigger = "scroll",
  delay = 0,
  ...rest
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** Animate direct children one by one (true) or the wrapper as one block. */
  stagger?: boolean;
  trigger?: "scroll" | "load";
  delay?: number;
  [key: `aria-${string}`]: string | undefined;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        const targets = stagger ? Array.from(el.children) : [el];
        gsap.set(el, { visibility: "visible" });
        const tween = gsap.from(targets, {
          opacity: 0,
          y: RISE,
          duration: DUR.slow,
          ease: EASE.out,
          delay,
          // Children past the 8th land with the 8th instead of trailing on.
          stagger: (i) => Math.min(i, MAX_STAGGER_CHILDREN - 1) * STAGGER.children,
          clearProps: "transform,opacity",
          paused: trigger === "scroll",
        });
        if (trigger === "scroll") return whenNear(el, () => tween.play());
      });
    },
    { scope: ref },
  );

  return (
    <El ref={ref} id={id} className={className} data-reveal="" {...rest}>
      {children}
    </El>
  );
}
