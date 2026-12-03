import type { Metadata } from "next";
import { matterOptions } from "@/lib/enquiry";
import { getLeadStore } from "@/lib/leads/store";
import { LEAD_STATUSES } from "@/lib/leads/types";
import { deleteLead, setLeadStatus } from "./actions";

export const metadata: Metadata = { title: "Enquiries", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const matterLabel = (v: string) => matterOptions.find((o) => o.value === v)?.label ?? v;
const when = (iso: string) =>
  new Date(iso.replace(" ", "T")).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

export default async function EnquiriesPage() {
  const store = getLeadStore();
  const rows = store ? await store.list(500) : [];

  return (
    <section className="wrap py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label label-brass">Admin · private</p>
          <h1 className="t-h1 mt-3">Enquiries</h1>
          <p className="t-small ink-2 mt-3">
            {rows.length} stored · {rows.filter((r) => r.status === "new").length} new ·{" "}
            {rows.filter((r) => r.consultation).length} asked for the 10-minute consultation
          </p>
        </div>
        <a href="/admin/enquiries/export" className="btn btn-outline">
          <span className="btn-label">Download CSV</span>
        </a>
      </div>

      {!store && (
        <p className="t-body mt-10 border border-oxblood p-5">
          No database is connected, so enquiries are only being emailed. Set <code>DATABASE_URL</code> to store them here.
        </p>
      )}

      {store && rows.length === 0 && <p className="t-body ink-2 mt-10">No enquiries yet.</p>}

      <ul className="mt-10 border-t border-rule">
        {rows.map((r) => (
          <li key={r.id} className="grid gap-x-10 gap-y-4 border-b border-rule py-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_240px]">
            <div>
              <p className="label label-2 tnum">{when(r.createdAt)}</p>
              <p className="t-h3 mt-2">{r.name}</p>
              <p className="t-small mt-1">
                <a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`} className="link tnum">
                  {r.phone}
                </a>
              </p>
              {r.email && (
                <p className="t-small mt-1 break-all">
                  <a href={`mailto:${r.email}`} className="link">
                    {r.email}
                  </a>
                </p>
              )}
            </div>
            <div>
              <p className="label label-brass">
                {matterLabel(r.matter)}
                {r.consultation && " · 10-minute consultation (₹99)"}
              </p>
              {r.description && <p className="t-body mt-2 whitespace-pre-wrap">{r.description}</p>}
              {r.deadline && <p className="t-small ink-2 mt-2 tnum">Deadline: {r.deadline}</p>}
              {r.documents && <p className="t-small ink-2 mt-2 whitespace-pre-wrap">Documents: {r.documents}</p>}
              <p className="label label-2 mt-3">
                {r.source === "hero" ? "Home form" : r.source === "service" ? "Service page form" : "Contact form"} · {r.emailed ? "emailed" : "NOT emailed"}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <form action={setLeadStatus} className="flex gap-2">
                <input type="hidden" name="id" value={r.id} />
                <label className="sr-only" htmlFor={`s-${r.id}`}>
                  Status
                </label>
                <select id={`s-${r.id}`} name="status" defaultValue={r.status} className="input !min-h-[44px] !py-1">
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button type="submit" className="btn btn-outline !px-4">
                  <span className="btn-label">Save</span>
                </button>
              </form>
              <form action={deleteLead}>
                <input type="hidden" name="id" value={r.id} />
                <button type="submit" className="link label text-oxblood">
                  Delete permanently
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
