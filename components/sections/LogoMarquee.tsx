"use client";

import { useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { MQ } from "@/lib/motion";
import { MEDIA } from "@/lib/media";
import type { Client } from "@/lib/content";
import { ClientLogo } from "@/components/ui/ClientLogo";

/** px per frame. Slow enough to read a logo as it passes. */
const SCROLL_SPEED = 0.6;

/**
 * Client logos on an Embla auto-scroll loop. Draggable; pauses on hover/touch.
 * Logos sit at grayscale 60% and go to full colour on hover or focus.
 * Under reduced motion it stays still and is only draggable.
 */
export function LogoMarquee({ clients }: { clients: Client[] }) {
  const [reduced, setReduced] = useState(true);
  useEffect(() => setReduced(window.matchMedia(MQ.reduced).matches), []);

  // Memoised: a fresh plugin instance every render would re-init Embla each time.
  const plugins = useMemo(
    () => (reduced ? [] : [AutoScroll({ speed: SCROLL_SPEED, stopOnInteraction: false, stopOnMouseEnter: true, startDelay: 0 })]),
    [reduced],
  );
  const [viewportRef, embla] = useEmblaCarousel({ loop: true, dragFree: true, align: "start" }, plugins);

  // Only scroll while on screen: no per-frame work for a strip nobody can see.
  useEffect(() => {
    const autoScroll = embla?.plugins()?.autoScroll;
    const node = embla?.rootNode();
    if (!autoScroll || !node) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? autoScroll.play() : autoScroll.stop()));
    io.observe(node);
    return () => io.disconnect();
  }, [embla]);

  return (
    <div ref={viewportRef} className="overflow-hidden border-y border-hairline">
      <ul className="flex touch-pan-y">
        {clients.map((c) => (
          <li
            key={c.name}
            className="group flex h-32 shrink-0 items-center gap-5 border-r border-hairline px-8"
          >
            {MEDIA.clientLogos.ready && c.logo ? (
              <>
                <ClientLogo src={c.logo} name={c.name} size={64} />
                {/* Name is visual only; the image alt already announces it */}
                <span aria-hidden="true" className="max-w-[16ch] text-[18px] font-medium leading-snug text-muted-4 transition-colors duration-200 group-hover:text-paper">
                  {c.name}
                </span>
              </>
            ) : (
              <span className="text-[18px] font-medium leading-snug text-muted-4 transition-colors duration-200 group-hover:text-paper">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
