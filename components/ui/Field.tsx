import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { AlertIcon, ChevronDown } from "./Icons";

type Shared = {
  id: string;
  label: string;
  /** Inline error text. When set, the field gets aria-invalid and an icon. */
  error?: string;
  hint?: string;
  /** Shown beside the label, e.g. "Optional". */
  optionalLabel?: string;
  className?: string;
};

// 16px text stops iOS from zooming on focus. 48px min height clears touch targets.
const CONTROL =
  "w-full min-h-12 border bg-ink-4 px-4 text-[16px] text-paper placeholder:text-muted-4 " +
  "transition-[border-color,background-color] duration-200 ease-out-expo " +
  "hover:border-hairline-strong focus-visible:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-40 " +
  "aria-invalid:border-[#ff6b6b]";

function borderFor(error?: string) {
  return error ? "border-[#ff6b6b]" : "border-hairline";
}

function describedBy(id: string, hint?: string, error?: string) {
  return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
}

function Frame({ id, label, error, hint, optionalLabel, className = "", children }: Shared & { children: React.ReactNode }) {
  return (
    <div className={"flex flex-col gap-2 " + className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-[15px] font-medium text-paper">
        <span>{label}</span>
        {optionalLabel && <span className="text-[13px] font-normal text-muted-4">{optionalLabel}</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-[13px] text-muted-4">
          {hint}
        </p>
      )}
      {/* Error colour #ff6b6b on --ink-2 is 6.9:1. Paired with an icon so it isn't colour-only. */}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-2 text-[14px] text-[#ff6b6b]" role="alert">
          <AlertIcon size={16} className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  id, label, error, hint, optionalLabel, className, prefix, ...input
}: Shared & { prefix?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const control = (
    <input
      id={id}
      name={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, hint, error)}
      className={CONTROL + " " + borderFor(error) + (prefix ? " pl-16" : "")}
      {...input}
    />
  );
  return (
    <Frame id={id} label={label} error={error} hint={hint} optionalLabel={optionalLabel} className={className}>
      {prefix ? (
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex w-12 items-center justify-center border-r border-hairline text-[16px] text-muted-5"
          >
            {prefix}
          </span>
          {control}
        </div>
      ) : (
        control
      )}
    </Frame>
  );
}

export function SelectField({
  id, label, error, hint, optionalLabel, className, options, placeholder, ...select
}: Shared & { options: readonly string[]; placeholder?: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Frame id={id} label={label} error={error} hint={hint} optionalLabel={optionalLabel} className={className}>
      <div className="relative">
        <select
          id={id}
          name={id}
          defaultValue=""
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={CONTROL + " " + borderFor(error) + " cursor-pointer appearance-none pr-12"}
          {...select}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-4" />
      </div>
    </Frame>
  );
}

export function TextAreaField({
  id, label, error, hint, optionalLabel, className, ...area
}: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Frame id={id} label={label} error={error} hint={hint} optionalLabel={optionalLabel} className={className}>
      <textarea
        id={id}
        name={id}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={CONTROL + " " + borderFor(error) + " resize-y py-3 leading-[1.5]"}
        {...area}
      />
    </Frame>
  );
}
