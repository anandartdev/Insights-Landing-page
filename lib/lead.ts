/**
 * Lead capture: validation, attribution (gclid / UTM) and submission.
 *
 * The site is a static export, so there is no server route. Leads POST as JSON
 * to NEXT_PUBLIC_LEAD_ENDPOINT, a Formspree form (https://formspree.io) set to
 * forward to dm@insightsmarketers.com. Formspree drops any submission whose
 * `_gotcha` honeypot field is filled.
 */

export type LeadField = "name" | "phone" | "business" | "industry" | "service" | "message";
export type LeadValues = Partial<Record<LeadField, string>>;
export type LeadErrors = Partial<Record<LeadField, string>>;

const MESSAGES: Record<Exclude<LeadField, "message" | "industry">, string> = {
  name: "Please enter your name.",
  phone: "Enter a 10-digit mobile number, e.g. 98765 43210.",
  business: "Please enter your business name.",
  service: "Choose the service you need.",
};

/** Strip spaces, dashes, a leading +91 / 91 / 0. Returns 10 digits or the cleaned input. */
export function normalisePhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
}

export function validateField(field: LeadField, value: string | undefined): string | undefined {
  const v = (value ?? "").trim();
  switch (field) {
    case "name":
      return v.length >= 2 ? undefined : MESSAGES.name;
    case "phone":
      // Indian mobile numbers: 10 digits starting 6–9
      return /^[6-9]\d{9}$/.test(normalisePhone(v)) ? undefined : MESSAGES.phone;
    case "business":
      return v.length >= 2 ? undefined : MESSAGES.business;
    case "service":
      return v ? undefined : MESSAGES.service;
    default:
      return undefined;
  }
}

export function validateAll(fields: readonly LeadField[], values: LeadValues): LeadErrors {
  const errors: LeadErrors = {};
  for (const f of fields) {
    const e = validateField(f, values[f]);
    if (e) errors[f] = e;
  }
  return errors;
}

/* ---------- Attribution ---------- */

export const ATTRIBUTION_KEYS = [
  "gclid", "gbraid", "wbraid",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
] as const;
export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number] | "landing_url" | "referrer", string>>;

const STORAGE_KEY = "im_attribution";

/** Capture ad click IDs + UTMs on first load of the session (first touch wins). */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as Attribution;
    const params = new URLSearchParams(window.location.search);
    const data: Attribution = { landing_url: window.location.href, referrer: document.referrer || undefined };
    for (const k of ATTRIBUTION_KEYS) {
      const v = params.get(k);
      if (v) data[k] = v.slice(0, 200);
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch {
    return {};
  }
}

/* ---------- Submit ---------- */

export class LeadSubmitError extends Error {}

export async function submitLead(values: LeadValues, attribution: Attribution, form: "full" | "panel" | "hero") {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
  const payload = {
    name: values.name?.trim(),
    phone: `+91 ${normalisePhone(values.phone ?? "")}`,
    business: values.business?.trim() || undefined,
    industry: values.industry || undefined,
    service: values.service || undefined,
    message: values.message?.trim() || undefined,
    form,
    ...attribution,
    _subject: `New lead: ${values.business?.trim() || values.name?.trim() || "website"}`,
  };

  if (!endpoint) {
    if (process.env.NODE_ENV === "development") {
      // Local preview without a Formspree form: pretend it worked.
      console.info("[lead] NEXT_PUBLIC_LEAD_ENDPOINT not set, simulated submit:", payload);
      await new Promise((r) => setTimeout(r, 900));
      return;
    }
    throw new LeadSubmitError("Lead endpoint is not configured");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new LeadSubmitError(`Lead endpoint responded ${res.status}`);
}
