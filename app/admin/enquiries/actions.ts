"use server";

import { revalidatePath } from "next/cache";
import { getLeadStore } from "@/lib/leads/store";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/leads/types";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// These run behind proxy.ts (Basic auth on /admin/*), because a server action posts to the page it is used on.
export async function setLeadStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as LeadStatus;
  if (!UUID.test(id)) return;
  if (!LEAD_STATUSES.includes(status)) return;
  await getLeadStore()?.setStatus(id, status);
  revalidatePath("/admin/enquiries");
}

/** Erases one enquiry permanently (for a data-erasure request under the DPDP Act). */
export async function deleteLead(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!UUID.test(id)) return;
  await getLeadStore()?.remove(id);
  revalidatePath("/admin/enquiries");
}
