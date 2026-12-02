import { getLeadStore } from "@/lib/leads/store";

export const dynamic = "force-dynamic";

/** A cell starting with = + - @ would run as a formula in Excel, so it is neutralised. */
const cell = (v: string | boolean | null) => {
  let s = v === null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  const rows = (await getLeadStore()?.list(5000)) ?? [];
  const head = ["received", "name", "phone", "email", "service", "consultation", "deadline", "description", "documents", "source", "status", "emailed"];
  const lines = rows.map((r) =>
    [r.createdAt, r.name, r.phone, r.email, r.matter, r.consultation, r.deadline, r.description, r.documents, r.source, r.status, r.emailed].map(cell).join(","),
  );
  return new Response("﻿" + [head.join(","), ...lines].join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="enquiries.csv"',
      "Cache-Control": "no-store",
    },
  });
}
