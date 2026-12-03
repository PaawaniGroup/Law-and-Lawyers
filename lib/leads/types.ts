export type LeadSource = "hero" | "contact" | "service";
export type LeadStatus = "new" | "contacted" | "closed";
export const LEAD_STATUSES: LeadStatus[] = ["new", "contacted", "closed"];

/** What the visitor submitted. Optional fields are null when left blank. */
export interface LeadInput {
  source: LeadSource;
  name: string;
  phone: string;
  email: string | null;
  matter: string;
  deadline: string | null;
  description: string | null;
  documents: string | null;
  /** Asked for the paid 10-minute consultation. */
  consultation: boolean;
}

export interface LeadRow extends LeadInput {
  id: string;
  createdAt: string;
  status: LeadStatus;
  /** True if the enquiry email reached the firm. */
  emailed: boolean;
}

export interface LeadStore {
  insert(lead: LeadInput, emailed: boolean): Promise<void>;
  list(limit?: number): Promise<LeadRow[]>;
  setStatus(id: string, status: LeadStatus): Promise<void>;
  remove(id: string): Promise<void>;
}
