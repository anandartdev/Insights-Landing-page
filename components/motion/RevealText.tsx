"use client";

import { useRef, type ReactNode } from "react";
import {
  DUR, EASE, MARK_DELAY, MQ, STAGGER,
  SplitText, gsap, useGSAP, whenNear,
} from "@/lib/motion";

type Mode = "lines" | "chars";
type Tag = "h1" | "h2" | "h3" | "p";

/**
 * The signature move.
 *  - mode "lines" (every H2): SplitText lines inside masks, each rising 105% → 0.
 *  - mode "chars" (hero H1 only, on load): chars rise with a slight rotateX.
 * Then any <mark class="accent-mark"> inside wipes in 0.25s after the text lands.
 *
 * Without JS, or under reduced motion, nothing is armed and the final state
 * (text visible, accent mark already in place) is what renders.
 */
export function RevealText({
  as: El = "h2",
  mode = "lines",
  trigger = "scroll",
  delay = 0,
  skipIfVisible = false,
  id,
  className,
  children,
}: {
  as?: Tag;
  mode?: Mode;
  /** "load" plays immediately (hero); "scroll" waits for the element to enter. */
  trigger?: "scroll" | "load";
  delay?: number;
  /**
   * For trigger "load": if a CSS failsafe has already made the text visible
   * by the time JS runs (slow phone), skip the entrance and keep the final
   * state. Animating text the reader is already looking at would only flicker.
   */
  skipIfVisible?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        if (trigger === "load" && skipIfVisible && getComputedStyle(el).visibility === "visible") {
          gsap.set(el, { visibility: "visible" });
          return;
        }
        const marks = Array.from(el.querySelectorAll<HTMLElement>("mark.accent-mark"));
        marks.forEach((m) => m.classList.add("is-armed"));
        let markCall: gsap.core.Tween | undefined;
        let split: SplitText | undefined;

        const markIn = () => {
          markCall?.kill();
          markCall = gsap.delayedCall(MARK_DELAY, () => marks.forEach((m) => m.classList.add("is-marked")));
        };

        const play = () => {
          split = SplitText.create(el, {
            type: mode === "chars" ? "words,chars" : "lines",
            mask: mode === "lines" ? "lines" : undefined,
            linesClass: "line",
            // Re-split on resize and once web fonts land, so line breaks stay true.
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { visibility: "visible" });
              if (mode === "chars") gsap.set(el, { perspective: 600 });

              const targets = mode === "chars" ? self.chars : self.lines;
              const vars: gsap.TweenVars =
                mode === "chars"
                  ? { y: 40, rotateX: -40, opacity: 0, duration: DUR.chars, stagger: STAGGER.chars, ease: EASE.out }
                  : { yPercent: 105, duration: DUR.maskLine, stagger: STAGGER.lines, ease: EASE.out };

              return gsap.from(targets, { ...vars, delay, onComplete: markIn });
            },
          });
        };

        let stopWatching: (() => void) | undefined;
        if (trigger === "load") {
          play();
        } else {
          // Hold it hidden (inline, so it survives the 4s gate failsafe) until it's reached.
          gsap.set(el, { visibility: "hidden" });
          stopWatching = whenNear(el, play);
        }

        return () => {
          stopWatching?.();
          markCall?.kill();
          split?.revert();
          gsap.set(el, { clearProps: "visibility,perspective" });
          marks.forEach((m) => m.classList.remove("is-armed", "is-marked"));
        };
      });
    },
    { scope: ref },
  );

  return (
    <El ref={ref} id={id} className={className} data-reveal="">
      {children}
    </El>
  );
}
