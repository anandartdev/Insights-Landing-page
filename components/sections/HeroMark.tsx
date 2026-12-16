/**
 * The "H" from the INSIGHTS wordmark, filled with the accent colour.
 * public/images/logo-h.png is a 10× smoothed trace of that letter from logo.png
 * (600 × 710), used as a CSS mask so the colour comes from --accent.
 */
import { asset } from "@/lib/base-path";

const MARK = { src: "/images/logo-h.png", width: 600, height: 710 };

export function HeroMark({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      className={"bg-accent " + className}
      style={{
        aspectRatio: `${MARK.width} / ${MARK.height}`,
        maskImage: `url(${asset(MARK.src)})`,
        maskSize: "100% 100%",
        maskRepeat: "no-repeat",
        ...style,
      }}
    />
  );
}
