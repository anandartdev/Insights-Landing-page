"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { MQ } from "@/lib/motion";
import { MEDIA } from "@/lib/media";

type Reel = { id: string; src: string; poster?: string; href?: string; label: string };

function ArrowButton({ dir, onClick, disabled }: { dir: "prev" | "next"; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous reel" : "Next reel"}
      className="flex size-12 items-center justify-center rounded-pill border border-hairline-strong text-paper transition-colors duration-200 hover:border-paper hover:bg-paper/5 active:bg-ink-4 disabled:opacity-40"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

/**
 * Embla slider of 9:16 reels. The centred reel is full size; neighbours sit
 * at 0.85 scale and 50% opacity. Only the centred reel plays; the rest are
 * paused, and a reel's src is only attached once it is selected or adjacent.
 */
export function ReelSlider({ reels }: { reels: Reel[] }) {
  const [viewportRef, embla] = useEmblaCarousel({ loop: true, align: "center", skipSnaps: false });
  const [selected, setSelected] = useState(0);
  const [reduced, setReduced] = useState(false);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => setReduced(window.matchMedia(MQ.reduced).matches), []);

  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  // Play the centred reel, pause the others.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === selected && !reduced) v.play().catch(() => {});
      else v.pause();
    });
  }, [selected, reduced]);

  const n = reels.length;
  const isNear = (i: number) => [0, 1, n - 1].includes((i - selected + n) % n);

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Reels from our Instagram">
      <div ref={viewportRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {reels.map((r, i) => {
            const active = i === selected;
            return (
              <div
                key={r.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                aria-current={active || undefined}
                className="w-[64vw] max-w-[300px] shrink-0 px-2 md:px-3"
              >
                <div
                  className={
                    "transition-[transform,opacity] duration-[420ms] ease-out-expo " +
                    (active ? "scale-100 opacity-100" : "scale-[0.85] opacity-50")
                  }
                >
                  {MEDIA.reels.ready ? (
                    <video
                      ref={(el) => {
                        videos.current[i] = el;
                      }}
                      src={isNear(i) ? r.src : undefined}
                      poster={r.poster}
                      aria-label={r.label}
                      className="aspect-[9/16] w-full rounded-[24px] bg-ink-3 object-cover"
                      muted
                      loop
                      playsInline
                      preload="none"
                      controls={reduced && active}
                    />
                  ) : (
                    <MediaPlaceholder label={`${r.id}.mp4`} ratio="9 / 16" className="rounded-[24px]" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Phones: swipe + dots (6 × 44px targets fill the row). Arrows from sm. */}
      <div className="container-page mt-8 flex items-center justify-center gap-6 sm:justify-between">
        <div className="flex gap-1" role="group" aria-label="Choose a reel">
          {reels.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => embla?.scrollTo(i)}
              aria-label={`Go to reel ${i + 1}`}
              aria-current={i === selected || undefined}
              // 44px hit area around a thin bar
              className="group flex size-11 items-center justify-center"
            >
              <span
                className={
                  "block h-0.5 w-6 transition-[transform,background-color] duration-[420ms] ease-out-expo " +
                  (i === selected ? "scale-x-100 bg-accent" : "scale-x-50 bg-hairline-strong group-hover:bg-muted-4")
                }
              />
            </button>
          ))}
        </div>
        <div className="hidden gap-3 sm:flex">
          <ArrowButton dir="prev" onClick={() => embla?.scrollPrev()} />
          <ArrowButton dir="next" onClick={() => embla?.scrollNext()} />
        </div>
      </div>
    </div>
  );
}
