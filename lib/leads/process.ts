import { headers } from "next/headers";
import { site } from "@/content/site";
import type { EnquiryFieldErrors, EnquiryState } from "@/lib/enquiry";
import { emailConfigured, sendEnquiryEmail } from "./notify";
import { rateLimited } from "./ratelimit";
import { getLeadStore } from "./store";
import type { LeadInput } from "./types";

const FALLBACK_MESSAGE = `Your enquiry could not be sent just now. Please telephone ${site.contact.phoneDisplay} or write to ${site.contact.email}.`;

export function toFieldErrors(issues: { path: PropertyKey[]; message: string }[]): EnquiryState {
  const fieldErrors: EnquiryFieldErrors = {};
  for (const issue of issues) {
    const field = issue.path[0] as keyof EnquiryFieldErrors | undefined;
    if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
  }
  return { status: "error", message: "Please correct the highlighted fields.", fieldErrors };
}

/**
 * Shared by both forms. The enquiry is emailed to the firm AND saved to the database (when one is configured).
 * It counts as received if either worked, so nothing is lost when one channel is down.
 */
export async function processLead(lead: LeadInput): Promise<EnquiryState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      message: `Too many enquiries have been sent from this connection. Please try again later, or telephone ${site.contact.phoneDisplay}.`,
      fieldErrors: {},
    };
  }

  const emailed = await sendEnquiryEmail(lead);
  let stored = false;
  const store = getLeadStore();
  if (store) {
    try {
      await store.insert(lead, emailed);
      stored = true;
    } catch (error) {
      console.error("[enquiry] could not save to the database:", error instanceof Error ? error.message : error);
    }
  }

  if (emailed || stored) return { status: "success" };

  // Nothing is configured: succeed in development so the flow can be tried; fail loudly in production.
  if (!emailConfigured() && !store && process.env.NODE_ENV !== "production") {
    console.info("[enquiry:dev] No email provider or store configured. Not sent:", lead.name);
    return { status: "success" };
  }
  return { status: "error", message: FALLBACK_MESSAGE, fieldErrors: {} };
}
