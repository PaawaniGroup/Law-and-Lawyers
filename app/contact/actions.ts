"use server";

import { enquirySchema, quickEnquirySchema, type EnquiryState } from "@/lib/enquiry";
import { processLead, toFieldErrors } from "@/lib/leads/process";

const clean = (v: string | undefined) => (v && v.trim() ? v.trim() : null);

const fields = (formData: FormData) =>
  Object.fromEntries([...formData.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;

/** Full enquiry form (Contact page). */
export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const raw = fields(formData);
  if (raw.website) return { status: "success" }; // honeypot: bots learn nothing
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) return toFieldErrors(parsed.error.issues);
  const d = parsed.data;
  return processLead({
    source: "contact",
    name: d.name,
    phone: d.phone,
    email: d.email,
    matter: d.matter,
    deadline: clean(d.deadline),
    description: d.description,
    documents: clean(d.documents),
    consultation: d.consultation === "on",
  });
}

/** Short form at the top of the home page. */
export async function submitQuickEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const raw = fields(formData);
  if (raw.website) return { status: "success" };
  const parsed = quickEnquirySchema.safeParse(raw);
  if (!parsed.success) return toFieldErrors(parsed.error.issues);
  const d = parsed.data;
  return processLead({
    source: d.source ?? "hero",
    name: d.name,
    phone: d.phone,
    email: clean(d.email),
    matter: d.matter,
    deadline: null,
    description: clean(d.description),
    documents: null,
    consultation: d.consultation === "on",
  });
}
