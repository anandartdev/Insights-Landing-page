"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { MQ } from "@/lib/motion";
import { MEDIA } from "@/lib/media";
import { CONTACT } from "@/lib/content";

type Reel = {
  id: string;
  src: string;
  poster?: string;
  href?: string;
  label: string;
};

function ArrowButton({
  dir,
  onClick,
  disabled,
}: {
  dir: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous reel" : "Next reel"}
      className="flex size-12 items-center justify-center rounded-pill border border-hairline-strong text-paper transition-colors duration-200 hover:border-paper hover:bg-paper/5 active:bg-ink-4 disabled:opacity-40"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

/**
 * Embla slider of 9:16 reels. The centred reel is full size; neighbours sit
 * at 0.85 scale and 50% opacity. Only the centred reel plays; the rest are
 * paused, and a reel's src is only attached once it is selected or adjacent.
 *
 * The reels are rendered twice: Embla can only loop when the track is wider
 * than the viewport, and six 300px reels fit inside a wide desktop screen,
 * which left the arrows with nowhere to go. Two copies loop at any width.
 *
 * Mouse hover previews a reel: a neighbour brightens, grows and plays; the
 * centred reel lifts with an accent ring. Clicking any reel opens it on
 * Instagram in a new tab (Embla swallows the click that ends a drag).
 * Touch keeps swipe + dots, since hover has no touch equivalent.
 */
export function ReelSlider({ reels }: { reels: Reel[] }) {
  const [viewportRef, embla] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });
  const [snap, setSnap] = useState(0); // index into slides (both copies)
  const [hovered, setHovered] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);

  const n = reels.length;
  const slides = [...reels, ...reels];
  const m = slides.length;
  const selected = snap % n; // index into reels

  useEffect(() => setReduced(window.matchMedia(MQ.reduced).matches), []);

  const onSelect = useCallback(
    () => embla && setSnap(embla.selectedScrollSnap()),
    [embla],
  );
  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  // Play the centred reel and any hovered reel; pause the others.
  useEffect(() => {
    videos.current.forEach((v, j) => {
      if (!v) return;
      if ((j === snap || j === hovered) && !reduced) v.play().catch(() => {});
      else v.pause();
    });
  }, [snap, hovered, reduced]);

  const ringDist = (a: number, b: number) =>
    Math.min((a - b + m) % m, (b - a + m) % m);
  const isNear = (j: number) => ringDist(j, snap) <= 1;
  // Dots jump to whichever copy of reel i is closest, so the slider never spins the long way.
  const goTo = (i: number) =>
    embla?.scrollTo(ringDist(i, snap) <= ringDist(i + n, snap) ? i : i + n);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Reels from our Instagram"
    >
      <div ref={viewportRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {slides.map((r, j) => {
            const active = j === snap;
            const hover = j === hovered;
            const state = active
              ? "scale-100 opacity-100" +
                (hover ? " motion-safe:-translate-y-2" : "")
              : hover
                ? "scale-[0.9] opacity-90"
                : "scale-[0.85] opacity-50";
            return (
              <div
                key={`${r.id}-${j}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${(j % n) + 1} of ${n}`}
                aria-current={active || undefined}
                className="w-[64vw] max-w-[300px] shrink-0 px-2 md:px-3"
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setHovered(j)
                }
                onPointerLeave={() => setHovered(null)}
              >
                <div
                  className={
                    // Tailwind v4 scale/translate are their own CSS properties, not transform.
                    "transition-[scale,translate,opacity] duration-[420ms] ease-out-expo motion-reduce:transition-none " +
                    state
                  }
                >
                  {MEDIA.reels.ready ? (
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch reel ${(j % n) + 1} on Instagram (opens in a new tab)`}
                      className="block rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <video
                        ref={(el) => {
                          videos.current[j] = el;
                        }}
                        src={isNear(j) || hover ? r.src : undefined}
                        poster={r.poster}
                        aria-label={r.label}
                        className={
                          "aspect-[9/16] w-full rounded-[24px] bg-ink-3 object-cover ring-2 transition-[box-shadow] duration-300 " +
                          (active && hover ? "ring-accent" : "ring-transparent")
                        }
                        muted
                        loop
                        playsInline
                        preload="none"
                      />
                    </a>
                  ) : (
                    <MediaPlaceholder
                      label={`${r.id}.mp4`}
                      ratio="9 / 16"
                      className="rounded-[24px]"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Source account. */}
      {MEDIA.reels.ready && (
        <p className="container-page mt-4 flex justify-center text-sm">
          <a
            href={CONTACT.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-semibold text-paper underline decoration-hairline-strong underline-offset-4 transition-colors duration-200 hover:decoration-accent focus-visible:decoration-accent"
          >
            @insightsmarketers
            <span aria-hidden="true"> &#8599;</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}

      {/* Phones: swipe + dots (6 × 44px targets fill the row). Arrows from sm. */}
      <div className="container-page mt-6 flex items-center justify-center gap-6 sm:justify-between">
        <div className="flex gap-1" role="group" aria-label="Choose a reel">
          {reels.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to reel ${i + 1}`}
              aria-current={i === selected || undefined}
              // 44px hit area around a thin bar
              className="group flex size-11 items-center justify-center"
            >
              <span
                className={
                  "block h-0.5 w-6 transition-[scale,background-color] duration-[420ms] ease-out-expo " +
                  (i === selected
                    ? "scale-x-100 bg-accent"
                    : "scale-x-50 bg-hairline-strong group-hover:bg-muted-4")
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
