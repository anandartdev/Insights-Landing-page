/**
 * GTM dataLayer events. Google Ads conversions are configured in GTM, one
 * trigger per event name below.
 */
export type TrackEvent = "form_submit" | "whatsapp_click" | "call_click" | "proposal_open";

type DataLayerWindow = Window & { dataLayer?: Array<Record<string, unknown>> };

export function track(event: TrackEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

/* ---------- Talk panel open/close bus ---------- */

export const TALK_OPEN_EVENT = "im:talk-open";

/** Open the slide-in "Let's Talk" panel. `from` names the button, for tracking. */
export function openTalkPanel(from: string) {
  window.dispatchEvent(new CustomEvent(TALK_OPEN_EVENT, { detail: { from } }));
}
