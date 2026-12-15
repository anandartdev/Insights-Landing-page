"use client";

import { useLayoutEffect, useState } from "react";
import { RevealText } from "@/components/motion/RevealText";
import { Marked } from "@/components/ui/SectionHead";
import { HERO } from "@/lib/content";

type VariantKey = keyof typeof HERO.variants;

/** utm_term keywords → headline variant. First match wins. */
const TERM_RULES: Array<[RegExp, VariantKey]> = [
  [/web|site|develop|landing|ecommerce|e-commerce/i, "web"],
  [/brand|logo|identity|packag|graphic/i, "brand"],
  [/ads|ppc|google|sem|lead|marketing|campaign/i, "ads"],
];

/** `?s=web|brand|ads` wins; otherwise infer from utm_term; otherwise default. */
export function pickVariant(search: string): VariantKey | null {
  const params = new URLSearchParams(search);
  const s = params.get("s")?.toLowerCase();
  if (s && s in HERO.variants) return s as VariantKey;
  const term = params.get("utm_term");
  if (term) for (const [re, key] of TERM_RULES) if (re.test(term)) return key;
  return null;
}

/**
 * Hero H1 with Google Ads message match. The default headline is in the
 * static HTML (SEO, no-JS); a matching variant swaps in before first paint
 * (layout effect, and the motion gate keeps the H1 hidden until then).
 */
export function HeroHeadline({ delay = 0 }: { delay?: number }) {
  const [variant, setVariant] = useState<VariantKey | null>(null);

  useLayoutEffect(() => {
    setVariant(pickVariant(window.location.search));
  }, []);

  const text = variant ? HERO.variants[variant] : HERO.headline;

  return (
    // key: remount (and re-split) cleanly when the variant changes
    <RevealText
      key={variant ?? "default"}
      as="h1"
      id="hero-h"
      mode="chars"
      trigger="load"
      delay={delay}
      skipIfVisible
      className="t-hero max-w-[12ch]"
    >
      <Marked text={text} />
    </RevealText>
  );
}
