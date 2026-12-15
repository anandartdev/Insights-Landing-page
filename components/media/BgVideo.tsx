"use client";

import { useEffect, useState } from "react";
import { MQ } from "@/lib/motion";

type NetworkInformation = { saveData?: boolean };

/**
 * Decorative background video (hero, services).
 * The poster <img> is server-rendered (it is the hero's LCP element); the
 * <video> is only mounted after hydration, and never under Save-Data or
 * reduced motion, where the poster alone is shown.
 */
export function BgVideo({
  mp4,
  webm,
  poster,
  className = "",
  priority = false,
}: {
  mp4: string;
  webm?: string;
  poster?: string;
  className?: string;
  /** Eager-load the poster (hero only). */
  priority?: boolean;
}) {
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    const reduced = window.matchMedia(MQ.reduced).matches;
    setPlay(!reduced && !conn?.saveData);
  }, []);

  const media = "absolute inset-0 h-full w-full object-cover grayscale";

  return (
    <div aria-hidden="true" className={"absolute inset-0 " + className}>
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element -- static export; plain <img> keeps fetchpriority control
        <img
          src={poster}
          alt=""
          className={media}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      )}
      {play && (
        <video className={media} autoPlay muted loop playsInline preload="metadata" poster={poster} tabIndex={-1}>
          {webm && <source src={webm} type="video/webm" />}
          <source src={mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
