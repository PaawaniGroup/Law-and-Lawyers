import type { LeadInput, LeadRow, LeadStatus, LeadStore } from "./types";

/** Runs one parameterised statement and returns its rows. Injected, so the SQL can be tested without a server. */
export type Query = (text: string, params?: unknown[]) => Promise<Record<string, unknown>[]>;

export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS enquiries (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at   timestamptz NOT NULL DEFAULT now(),
  source       text NOT NULL,
  name         text NOT NULL,
  phone        text NOT NULL,
  email        text,
  matter       text NOT NULL,
  deadline     date,
  description  text,
  documents    text,
  consultation boolean NOT NULL DEFAULT false,
  consent_at   timestamptz NOT NULL DEFAULT now(),
  status       text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','closed')),
  emailed      boolean NOT NULL DEFAULT false
)`;

const COLUMNS = `id::text AS id, created_at::text AS created_at, source, name, phone, email, matter,
  deadline::text AS deadline, description, documents, consultation, status, emailed`;

const toRow = (r: Record<string, unknown>): LeadRow => ({
  id: String(r.id),
  createdAt: String(r.created_at),
  source: r.source as LeadRow["source"],
  name: String(r.name),
  phone: String(r.phone),
  email: (r.email as string | null) ?? null,
  matter: String(r.matter),
  deadline: (r.deadline as string | null) ?? null,
  description: (r.description as string | null) ?? null,
  documents: (r.documents as string | null) ?? null,
  consultation: Boolean(r.consultation),
  status: r.status as LeadStatus,
  emailed: Boolean(r.emailed),
});

export function pgStore(query: Query): LeadStore {
  let ready: Promise<unknown> | undefined;
  const ensure = () => (ready ??= query(SCHEMA_SQL).catch((e) => { ready = undefined; throw e; }));

  return {
    async insert(l: LeadInput, emailed: boolean) {
      await ensure();
      await query(
        `INSERT INTO enquiries (source, name, phone, email, matter, deadline, description, documents, consultation, emailed)
         VALUES ($1,$2,$3,$4,$5,$6::date,$7,$8,$9,$10)`,
        [l.source, l.name, l.phone, l.email, l.matter, l.deadline, l.description, l.documents, l.consultation, emailed],
      );
    },
    async list(limit = 200) {
      await ensure();
      return (await query(`SELECT ${COLUMNS} FROM enquiries ORDER BY created_at DESC LIMIT $1`, [limit])).map(toRow);
    },
    async setStatus(id, status) {
      await ensure();
      await query(`UPDATE enquiries SET status = $2 WHERE id = $1::uuid`, [id, status]);
    },
    async remove(id) {
      await ensure();
      await query(`DELETE FROM enquiries WHERE id = $1::uuid`, [id]);
    },
  };
}
