// Exercises the exact SQL used in production against an in-process PostgreSQL (PGlite).
// Run: node --no-warnings scripts/test-lead-store.mjs
import { PGlite } from "@electric-sql/pglite";
import { pgStore } from "../lib/leads/pg-store.ts";

const db = new PGlite();
const store = pgStore(async (text, params = []) => (await db.query(text, params)).rows);
let failed = 0;
const check = (name, ok) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"}  ${name}`); };

const lead = { source: "hero", name: "Test Person", phone: "+91 73029 83391", email: null, matter: "gst", deadline: null, description: null, documents: null, consultation: true };
await store.insert(lead, true);
await store.insert({ ...lead, source: "contact", name: "O'Brien; DROP TABLE enquiries;--", email: "a@b.in", deadline: "2026-12-31", description: "x".repeat(900), consultation: false }, false);

let rows = await store.list();
check("two rows stored, newest first", rows.length === 2 && rows[0].source === "contact");
check("hostile text stored verbatim (parameterised, no injection)", rows[0].name === "O'Brien; DROP TABLE enquiries;--");
check("table survived the injection attempt", (await store.list()).length === 2);
check("optional fields round-trip as null", rows[1].email === null && rows[1].deadline === null && rows[1].description === null);
check("deadline stored as a date", rows[0].deadline === "2026-12-31");
check("consultation and emailed flags kept", rows[1].consultation === true && rows[1].emailed === true && rows[0].emailed === false);
check("new rows default to status 'new'", rows.every((r) => r.status === "new"));

await store.setStatus(rows[1].id, "contacted");
check("status update works", (await store.list()).find((r) => r.id === rows[1].id)?.status === "contacted");
let rejected = false; try { await store.setStatus(rows[1].id, "bogus"); } catch { rejected = true; }
check("invalid status rejected by the database", rejected);
await store.remove(rows[0].id);
check("delete works (data-erasure requests)", (await store.list()).length === 1);
process.exit(failed ? 1 : 0);
