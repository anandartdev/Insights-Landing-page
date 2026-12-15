import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "accent" | "outline" | "ghost";
export type ButtonSize = "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Trailing ↗ arrow (nudges on hover). */
  arrow?: boolean;
  /** Leading pulsing accent dot, e.g. WhatsApp. */
  dot?: boolean;
  /** Leading icon node (decorative; mark it aria-hidden). */
  icon?: ReactNode;
  /** Diagonal shine sweep. Defaults to on for the accent variant only. */
  shine?: boolean;
  loading?: boolean;
  /** Accessible text announced while loading. */
  loadingLabel?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Let long labels wrap onto two lines (height grows from the size minimum). */
  wrap?: boolean;
  className?: string;
  children: ReactNode;
};

type AsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined };
type AsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string };

export type ButtonProps = AsButton | AsLink;

// Heights sit on the 4px scale: 48 (md) and 56 (lg; matches the 56px floating
// WhatsApp button). Both clear the 44px touch minimum.
const SIZE: Record<ButtonSize, string> = {
  md: "min-h-12 px-6 text-[15px] gap-2",
  lg: "min-h-14 px-8 text-[16px] gap-3",
};

const BASE =
  "group/btn relative inline-flex select-none items-center justify-center " +
  "rounded-pill font-semibold leading-none tracking-[-0.01em] " +
  "transition-[background-color,border-color,color,transform] duration-200 ease-out-expo " +
  "active:translate-y-px aria-busy:pointer-events-none " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-40 " +
  "disabled:cursor-not-allowed disabled:opacity-40 disabled:active:translate-y-0";

const VARIANT: Record<ButtonVariant, string> = {
  accent:
    "bg-accent text-ink hover:bg-accent-deep active:bg-accent-deep " +
    "aria-busy:bg-accent-deep",
  outline:
    "border border-hairline-strong text-paper hover:border-paper hover:bg-paper/5 active:bg-ink-4 " +
    // Light section (Pain Points): ink lines and text
    "in-[.surface-paper]:border-ink/25 in-[.surface-paper]:text-ink " +
    "in-[.surface-paper]:hover:border-ink in-[.surface-paper]:hover:bg-ink/5",
  ghost:
    "text-paper hover:bg-ink-3 active:bg-ink-4 " +
    "in-[.surface-paper]:text-ink in-[.surface-paper]:hover:bg-ink/5",
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      className="shrink-0 transition-transform duration-200 ease-out-expo group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = "accent",
    size = "md",
    arrow,
    dot,
    icon,
    shine,
    loading = false,
    loadingLabel = "Sending…",
    disabled = false,
    fullWidth,
    wrap = false,
    className,
    children,
    ...rest
  } = props;

  const showShine = (shine ?? variant === "accent") && !disabled && !loading;

  const classes = cx(
    BASE,
    SIZE[size],
    VARIANT[variant],
    showShine && "btn-shine",
    fullWidth && "w-full",
    wrap ? "py-3 text-center leading-snug" : "whitespace-nowrap",
    className,
  );

  const content = (
    <>
      {/* Keep the label in the layout while loading so the width never jumps */}
      <span className={cx("inline-flex items-center gap-[inherit]", loading && "invisible")}>
        {dot && <span className="ping-dot" aria-hidden="true" />}
        {icon}
        <span>{children}</span>
        {arrow && <Arrow />}
      </span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center gap-2">
          <span className="btn-spinner" aria-hidden="true" />
          <span className="sr-only">{loadingLabel}</span>
        </span>
      )}
    </>
  );

  if (props.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    const inert = disabled || loading;
    return (
      <a
        {...anchorRest}
        href={inert ? undefined : href}
        role={inert ? "link" : undefined}
        aria-disabled={disabled || undefined}
        aria-busy={loading || undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }

  const { onClick, ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type="button"
      {...buttonRest}
      onClick={loading ? undefined : onClick}
      disabled={disabled}
      aria-busy={loading || undefined}
      className={classes}
    >
      {content}
    </button>
  );
}
