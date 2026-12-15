"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Accordion } from "./Accordion";

export type TabItem = { id: string; label: string; content: ReactNode };

/**
 * WAI-ARIA tabs (automatic activation, roving tabindex, ←/→/Home/End) on
 * md and up; the same items render as an accordion below md.
 * One shared accent indicator slides between tabs using transform only.
 */
export function Tabs({ items, label, idPrefix }: { items: TabItem[]; label: string; idPrefix: string }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Position the indicator under the active tab; re-run on resize.
  useLayoutEffect(() => {
    const place = () => {
      const tab = tabRefs.current[active];
      const bar = indicatorRef.current;
      if (!tab || !bar) return;
      bar.style.transform = `translateX(${tab.offsetLeft}px) scaleX(${tab.offsetWidth})`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const focusTab = (i: number) => {
    const next = (i + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => focusTab(i + 1),
      ArrowLeft: () => focusTab(i - 1),
      Home: () => focusTab(0),
      End: () => focusTab(items.length - 1),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    }
  };

  return (
    <>
      {/* Desktop / tablet: tabs */}
      <div className="hidden md:block">
        <div role="tablist" aria-label={label} className="relative flex gap-8 border-b border-hairline">
          {items.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`${idPrefix}-tab-${item.id}`}
              aria-selected={active === i}
              aria-controls={`${idPrefix}-panel-${item.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="min-h-12 pb-4 pt-2 text-[17px] font-semibold text-muted-4 transition-colors duration-200 ease-out-expo hover:text-paper aria-selected:text-paper"
            >
              {item.label}
            </button>
          ))}
          {/* 1px-wide bar scaled to the tab width: transform-only movement */}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="absolute -bottom-px left-0 h-0.5 w-px origin-left bg-accent transition-transform duration-[420ms] ease-out-expo"
          />
        </div>
        {items.map((item, i) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`${idPrefix}-panel-${item.id}`}
            aria-labelledby={`${idPrefix}-tab-${item.id}`}
            hidden={active !== i}
            tabIndex={0}
            className="pt-12"
          >
            {item.content}
          </div>
        ))}
      </div>

      {/* Mobile: accordion */}
      <div className="md:hidden">
        <Accordion
          name={`${idPrefix}-acc`}
          defaultOpen={items[0]?.id}
          items={items.map((it) => ({ id: it.id, title: it.label, content: it.content }))}
        />
      </div>
    </>
  );
}
