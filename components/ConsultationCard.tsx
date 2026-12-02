import Link from "next/link";
import { site } from "@/content/site";

/** The 10-minute consultation offer. Renders nothing when the feature is switched off in content/site.ts. */
export function ConsultationCard({ className = "" }: { className?: string }) {
  if (!site.features.consultation) return null;
  const c = site.consultation;
  return (
    <aside aria-label={c.title} className={`border border-current p-6 ${className}`}>
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="label label-brass">{c.title}</p>
          <p className="t-small mt-3 max-w-[40ch]">{c.text}</p>
        </div>
        <p className="font-serif text-[2.75rem] leading-none tracking-[-0.02em] tnum" aria-label={`${c.priceInr} rupees for ${c.minutes} minutes`}>
          ₹{c.priceInr}
        </p>
      </div>
      <p className="mt-6">
        <Link href="/contact?consultation=1" className="link">
          Request it through the enquiry form <span className="a">→</span>
        </Link>
      </p>
    </aside>
  );
}
