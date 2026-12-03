import { Resend } from "resend";
import { site } from "@/content/site";
import { matterOptions } from "@/lib/enquiry";
import type { LeadInput } from "./types";

const matterLabel = (value: string) => matterOptions.find((o) => o.value === value)?.label ?? value;

function compose(l: LeadInput) {
  const subject = `${l.consultation ? "[10-min consultation] " : ""}Website enquiry: ${matterLabel(l.matter)} (${l.name})`;
  const text = [
    l.consultation ? "REQUEST: 10-minute consultation (₹99)" : null,
    `Name: ${l.name}`,
    `Phone: ${l.phone}`,
    `Email: ${l.email ?? "Not given"}`,
    `Service needed: ${matterLabel(l.matter)}`,
    `Relevant deadline: ${l.deadline ?? "Not stated"}`,
    "",
    "Brief description of the matter:",
    l.description ?? "Not given",
    "",
    "Documents available for review (listed, not uploaded):",
    l.documents ?? "Not stated",
    "",
    `Source: ${l.source === "hero" ? "home page form" : l.source === "service" ? "service page form" : "contact page form"}`,
    `Consent to process this information to respond to the enquiry: given (${new Date().toISOString()})`,
  ]
    .filter((x) => x !== null)
    .join("\n");
  return { subject, text };
}

export const emailConfigured = () =>
  Boolean((process.env.RESEND_API_KEY && process.env.RESEND_FROM) || process.env.FORMSPREE_ENDPOINT);

/** Emails the enquiry to the firm: Resend first, Formspree as fallback. Returns true if either accepted it. */
export async function sendEnquiryEmail(l: LeadInput): Promise<boolean> {
  const { subject, text } = compose(l);

  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (key && from) {
    try {
      const { error } = await new Resend(key).emails.send({
        from,
        to: [process.env.CONTACT_TO || site.contact.email],
        ...(l.email ? { replyTo: l.email } : {}),
        subject,
        text,
      });
      if (!error) return true;
    } catch {
      /* fall through to Formspree */
    }
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name: l.name, phone: l.phone, email: l.email ?? "", matter: matterLabel(l.matter), message: text, _subject: subject }),
      });
      if (res.ok) return true;
    } catch {
      /* not sent */
    }
  }
  return false;
}
