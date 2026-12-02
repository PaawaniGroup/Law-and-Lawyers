import postgres from "postgres";
import { fileStore } from "./file-store";
import { pgStore } from "./pg-store";
import type { LeadStore } from "./types";

let cached: LeadStore | null | undefined;

/**
 * The enquiry store, or null when none is available.
 *  - DATABASE_URL set  -> PostgreSQL (Neon, Supabase, Vercel Postgres, RDS...). The table is created on first use.
 *  - otherwise, in development -> a local JSON file.
 *  - otherwise (production, no database) -> null: enquiries are emailed only.
 */
export function getLeadStore(): LeadStore | null {
  if (cached !== undefined) return cached;
  const url = process.env.DATABASE_URL;
  if (url) {
    const sql = postgres(url, { max: 3, idle_timeout: 20, connect_timeout: 10 });
    cached = pgStore((text, params) => sql.unsafe(text, (params ?? []) as never[]) as unknown as Promise<Record<string, unknown>[]>);
  } else {
    cached = process.env.NODE_ENV === "production" ? null : fileStore();
  }
  return cached;
}
