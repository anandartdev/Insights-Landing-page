import type { ReactNode } from "react";

export type AccordionItem = { id: string; title: ReactNode; content: ReactNode };

/**
 * <details>-based accordion: keyboard, screen-reader and no-JS support for free.
 * Height animation is added in Phase 4.
 * `name` makes it exclusive (one open at a time) in browsers that support it.
 */
export function Accordion({
  items,
  name,
  defaultOpen,
  headingLevel = 3,
  className = "",
}: {
  items: AccordionItem[];
  name?: string;
  defaultOpen?: string;
  headingLevel?: 3 | 4;
  className?: string;
}) {
  const H = `h${headingLevel}` as "h3" | "h4";
  return (
    <div className={"border-t border-hairline " + className}>
      {items.map((item) => (
        <details key={item.id} name={name} open={item.id === defaultOpen} className="group border-b border-hairline">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
            <H className="text-[19px] font-semibold leading-snug tracking-[-0.01em]">{item.title}</H>
            {/* Plus that turns into a minus */}
            <span aria-hidden="true" className="relative size-6 shrink-0">
              <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-current" />
              <span className="absolute left-1/2 top-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-200 ease-out-expo group-open:scale-y-0" />
            </span>
          </summary>
          <div className="pb-6 pr-12">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
