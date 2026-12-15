/**
 * Grey-box stand-in for media that hasn't been dropped into /public yet.
 * Holds the right aspect ratio so swapping in the real file causes no layout shift.
 */
export function MediaPlaceholder({
  label,
  ratio = "16 / 9",
  className = "",
  tone = "dark",
  labelCorner = false,
}: {
  label: string;
  /** Put the label bottom-left (for full-bleed backgrounds behind copy). */
  labelCorner?: boolean;
  ratio?: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      aria-hidden="true"
      style={{ aspectRatio: ratio }}
      className={
        "relative flex overflow-hidden border border-dashed " +
        (labelCorner ? "items-start justify-end p-4 pt-24 " : "items-center justify-center ") +
        (tone === "dark" ? "border-hairline-strong bg-ink-3 text-muted-4 " : "border-ink/20 bg-ink/5 text-muted-1 ") +
        className
      }
    >
      {/* Diagonal cross so empty slots read as placeholders, not as design */}
      <svg className="absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M0 0 100 100M100 0 0 100" stroke="currentColor" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="relative bg-inherit px-3 py-1 font-mono text-[13px]">{label}</span>
    </div>
  );
}
