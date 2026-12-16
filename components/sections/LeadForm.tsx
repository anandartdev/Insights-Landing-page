"use client";

import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { AlertIcon, CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { CONTACT, CONTACT_SECTION } from "@/lib/content";
import {
  ATTRIBUTION_KEYS, captureAttribution, submitLead, validateAll, validateField,
  type Attribution, type LeadErrors, type LeadField, type LeadValues,
} from "@/lib/lead";
import { track } from "@/lib/track";

type Status = "idle" | "submitting" | "success" | "error";

type Variant = "full" | "panel" | "hero";

const FIELDS: Record<Variant, readonly LeadField[]> = {
  full: ["name", "phone", "business", "industry", "service", "message"],
  hero: ["name", "phone", "service"],
  panel: ["name", "phone"],
};

function readValues(form: HTMLFormElement): LeadValues {
  const fd = new FormData(form);
  const out: LeadValues = {};
  for (const k of FIELDS.full) {
    const v = fd.get(k);
    if (typeof v === "string") out[k] = v;
  }
  return out;
}

/**
 * Lead form. `variant="full"` is the contact section; `variant="panel"` is the
 * short Name + Phone form in the Talk panel; `variant="hero"` is the
 * above-the-fold Name + Phone + Service card for ad traffic. Validates on blur, re-checks as
 * you fix a field, and focuses the first problem on submit.
 */
export function LeadForm({
  variant = "full",
  idPrefix = "lead",
  className = "",
  autoFocus = false,
}: {
  variant?: Variant;
  idPrefix?: string;
  className?: string;
  autoFocus?: boolean;
}) {
  const f = CONTACT_SECTION.form;
  const fields = FIELDS[variant];
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [attr, setAttr] = useState<Attribution>({});
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => setAttr(captureAttribution()), []);
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") errorRef.current?.focus();
  }, [status]);

  const id = (k: LeadField) => `${idPrefix}-${k}`;

  // Delegated from the form: the event target is whichever control lost focus.
  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    const t = e.target as unknown as HTMLInputElement;
    const name = t.name as LeadField;
    if (!fields.includes(name)) return;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, t.value) }));
  };

  // Once a field shows an error, clear it as soon as the value becomes valid.
  const onInput = (e: FormEvent<HTMLFormElement>) => {
    const t = e.target as unknown as HTMLInputElement;
    const name = t.name as LeadField;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, t.value) }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    // Honeypot: bots fill every field. Pretend success, send nothing.
    if ((form.elements.namedItem("_gotcha") as HTMLInputElement | null)?.value) {
      setStatus("success");
      return;
    }
    const values = readValues(form);
    const found = validateAll(fields, values);
    setErrors(found);
    const first = fields.find((k) => found[k]);
    if (first) {
      form.querySelector<HTMLElement>(`#${id(first)}`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      await submitLead(values, attr, variant);
      track("form_submit", { form: variant, service: values.service ?? "" });
      setStatus("success");
    } catch (err) {
      console.error("[lead]", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className={"flex flex-col items-start gap-6 border border-hairline bg-ink-2 p-6 md:p-12 " + className} role="status">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent text-ink">
          <CheckIcon size={22} />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="t-h3 outline-none">
          {f.success}
        </h3>
        <p className="t-body text-muted-5">Want to talk sooner? Message us on WhatsApp.</p>
        <Button variant="outline" dot icon={<WhatsAppIcon />} href={CONTACT.whatsappHref} target="_blank" rel="noopener">
          WhatsApp Us
        </Button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      ref={formRef}
      id={`${idPrefix}-form`}
      noValidate
      onSubmit={onSubmit}
      onBlur={onBlur}
      onInput={onInput}
      aria-label={variant === "panel" ? "Request a call back" : "Get your growth plan"}
      // Without JS the browser posts straight to the endpoint
      action={process.env.NEXT_PUBLIC_LEAD_ENDPOINT}
      method="post"
      className={
        "flex flex-col " +
        (variant === "full" ? "gap-6 border border-hairline bg-ink-2 p-6 md:p-12 " : variant === "hero" ? "gap-4 " : "gap-6 ") +
        className
      }
    >
      {status === "error" && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="flex gap-3 border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 text-[15px] leading-snug text-paper outline-none"
        >
          <AlertIcon size={18} className="mt-0.5 shrink-0 text-[#ff6b6b]" />
          <p>
            {f.error}{" "}
            <a href={CONTACT.whatsappHref} target="_blank" rel="noopener" className="font-semibold underline underline-offset-2">
              Open WhatsApp
            </a>
          </p>
        </div>
      )}

      <TextField id={id("name")} name="name" label={f.name.label} autoComplete={f.name.autoComplete} error={errors.name} required autoFocus={autoFocus} />
      <TextField
        id={id("phone")}
        name="phone"
        label={f.phone.label}
        prefix={f.phone.prefix}
        hint={f.phone.hint}
        error={errors.phone}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        maxLength={16} // room for a pasted "+91 98470 12345"
        required
      />
      {variant === "hero" && (
        <SelectField id={id("service")} name="service" label={f.service.label} options={f.service.options} placeholder={f.service.placeholder} error={errors.service} required />
      )}
      {variant === "full" && (
        <>
          <TextField id={id("business")} name="business" label={f.business.label} autoComplete={f.business.autoComplete} error={errors.business} required />
          <SelectField id={id("industry")} name="industry" label={f.industry.label} options={f.industry.options} placeholder={f.industry.placeholder} optionalLabel={f.message.optional} />
          <SelectField id={id("service")} name="service" label={f.service.label} options={f.service.options} placeholder={f.service.placeholder} error={errors.service} required />
          <TextAreaField id={id("message")} name="message" label={f.message.label} optionalLabel={f.message.optional} />
        </>
      )}

      {/* Honeypot: hidden from people and assistive tech, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${idPrefix}-gotcha`}>Leave this empty</label>
        <input id={`${idPrefix}-gotcha`} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Attribution: lets leads be matched back to the ad that sent them */}
      {ATTRIBUTION_KEYS.map((k) => (attr[k] ? <input key={k} type="hidden" name={k} value={attr[k]} /> : null))}
      <input type="hidden" name="form" value={variant} />

      <Button type="submit" variant="accent" size="lg" arrow fullWidth loading={submitting} loadingLabel={f.sending}>
        {variant === "panel" ? "Call Me Back" : f.submit}
      </Button>
      <p className="text-[13px] leading-snug text-muted-4">{f.privacy}</p>
    </form>
  );
}
