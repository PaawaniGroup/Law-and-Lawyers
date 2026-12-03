"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { submitQuickEnquiry } from "@/app/contact/actions";
import { site } from "@/content/site";
import { matterOptions, QUICK_MESSAGE_MAX, type EnquiryField, type EnquiryState } from "@/lib/enquiry";
import { Seal } from "./Seal";
import { WhatsAppLink } from "./WhatsAppLink";

const initial: EnquiryState = { status: "idle" };

const LABELS: Record<string, string> = { name: "Name", phone: "Phone", matter: "Service", email: "Email", description: "Message", consent: "Consent" };

function FieldError({ idp, field, message }: { idp: string; field: EnquiryField; message?: string }) {
  return message ? (
    <p id={`${idp}-${field}-error`} className="field-error">
      {message}
    </p>
  ) : null;
}

/**
 * The short enquiry form at the top of the home page. Sits on a near-black panel (.night), so every
 * colour comes from the tokens. Submits through a transition so the fields are kept if there is an error.
 */
export function QuickEnquiryForm({
  idPrefix = "q",
  matter,
  source = "hero",
  heading = "Send an enquiry",
}: {
  /** Prefix for field ids, so two forms can sit on one page without clashing. */
  idPrefix?: string;
  /** A practice-area slug to pre-select, on a service page. */
  matter?: string;
  source?: "hero" | "service";
  heading?: string;
}) {
  const idp = idPrefix;
  const [state, formAction, pending] = useActionState(submitQuickEnquiry, initial);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  };

  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "success") doneRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
        <Seal size={132} stamp className="text-evergreen" />
        <h2 className="t-h3 mt-6">{site.form.success}</h2>
        <p className="t-small ink-2 mt-4">
          For anything urgent, telephone{" "}
          <a href={site.contact.phoneHref} className="link tnum">
            {site.contact.phoneDisplay}
          </a>
          , or message the firm on WhatsApp:
        </p>
        <p className="t-small mt-2">
          <WhatsAppLink />
        </p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.fieldErrors : {};
  const err = (f: EnquiryField) => errors[f];
  const inv = (f: EnquiryField) => (err(f) ? true : undefined);
  const desc = (f: EnquiryField) => (err(f) ? `${idp}-${f}-error` : undefined);
  const list = Object.entries(errors) as [EnquiryField, string][];

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby={`${idp}-title`} className="space-y-3">
      <div>
        <p className="label label-brass">Enquiry</p>
        <h2 id={`${idp}-title`} className="t-h3 mt-1 !text-[1.75rem]">
          {heading}
        </h2>
      </div>

      <div ref={summaryRef} tabIndex={-1} role="alert" aria-live="assertive" className="outline-none">
        {state.status === "error" && (
          <div className="border border-oxblood p-4">
            <p className="t-small font-medium text-oxblood">{state.message}</p>
            {list.length > 0 && (
              <ul className="t-small mt-2 space-y-1">
                {list.map(([f, m]) => (
                  <li key={f}>
                    <a href={`#${idp}-${f}`} className="link">
                      {LABELS[f] ?? f}: {m}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="field">
        <label htmlFor={`${idp}-name`} className="label">
          Full name <span className="req" aria-hidden="true">*</span>
        </label>
        <input id={`${idp}-name`} name="name" type="text" autoComplete="name" placeholder="Your full name" required aria-required="true" aria-invalid={inv("name")} aria-describedby={desc("name")} className="input !min-h-[48px] !py-2" />
        <FieldError idp={idp} field="name" message={err("name")} />
      </div>

      <div className="field">
        <label htmlFor={`${idp}-phone`} className="label">
          Phone <span className="req" aria-hidden="true">*</span>
        </label>
        <input id={`${idp}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Mobile number, e.g. 98765 43210" required aria-required="true" aria-invalid={inv("phone")} aria-describedby={desc("phone")} className="input tnum !min-h-[48px] !py-2" />
        <FieldError idp={idp} field="phone" message={err("phone")} />
      </div>

      <div className="field">
        <label htmlFor={`${idp}-matter`} className="label">
          Service needed <span className="req" aria-hidden="true">*</span>
        </label>
        <div className="relative">
          <select id={`${idp}-matter`} name="matter" required aria-required="true" defaultValue={matter ?? ""} aria-invalid={inv("matter")} aria-describedby={desc("matter")} className="input !min-h-[48px] !py-2 pr-10">
            <option value="" disabled>
              Select a service
            </option>
            {matterOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
            <path d="M1 1.5l5 5 5-5" />
          </svg>
        </div>
        <FieldError idp={idp} field="matter" message={err("matter")} />
      </div>

      <div className="field">
        <label htmlFor={`${idp}-description`} className="label">
          Message <span className="ink-2">(optional)</span>
        </label>
        <textarea id={`${idp}-description`} name="description" rows={1} placeholder="Briefly describe the matter" maxLength={QUICK_MESSAGE_MAX} aria-invalid={inv("description")} aria-describedby={desc("description")} className="input !min-h-[56px] !py-2" />
        <FieldError idp={idp} field="description" message={err("description")} />
      </div>

      <input type="hidden" name="source" value={source} />

      <div className="hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {site.features.consultation && (
        <label className="check border border-rule p-3">
          <input type="checkbox" name="consultation" />
          <span className="t-small font-medium">{site.consultation.optionLabel}</span>
        </label>
      )}

      <div>
        <label className="check">
          <input type="checkbox" name="consent" required aria-required="true" aria-invalid={inv("consent")} aria-describedby={desc("consent")} />
          <span className="t-small">
            I consent to The Law &amp; Lawyers using these details to respond to my enquiry, as described in the{" "}
            <Link href="/privacy" className="link">
              privacy notice
            </Link>
            . <span className="req text-oxblood" aria-hidden="true">*</span>
          </span>
        </label>
        <FieldError idp={idp} field="consent" message={err("consent")} />
      </div>

      <p className="t-small ink-2 border-l border-brass pl-3 text-[0.8125rem] leading-snug">{site.form.note}</p>

      <button type="submit" className="btn w-full justify-between" disabled={pending}>
        <span className="btn-label">{pending ? "Sending" : site.cta.enquiry}</span>
        <span className="arr" aria-hidden="true" />
      </button>
    </form>
  );
}
