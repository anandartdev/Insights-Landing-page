"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/lead";
import { track } from "@/lib/track";

/**
 * One delegated click listener for every WhatsApp and phone link on the page,
 * so no button has to remember to fire its own event. `location` is the
 * nearest section, which tells you which CTA converted.
 */
export function Tracking() {
  useEffect(() => {
    captureAttribution();

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const section = a.closest("section, nav, footer, dialog");
      const location = section?.id || section?.getAttribute("aria-label") || section?.tagName.toLowerCase() || "page";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { location });
      else if (href.startsWith("tel:")) track("call_click", { location });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
