import type { PracticeArea } from "@/content/site";
import { feesFor, site } from "@/content/site";

const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

/**
 * Fees for one service. Amounts come from content/site.ts (`fees` on the practice area; the 10-minute consultation price
 * from `consultation`). Where the firm has not set an amount, a visible [Confirm fee] placeholder is shown: no fee is invented.
 * Renders nothing when features.pricing is off.
 */
export function PricingPanel({ practice }: { practice: PracticeArea }) {
  if (!site.features.pricing) return null;
  const rows = feesFor(practice);
  return (
    <section aria-labelledby="pricing-title" className="border border-rule bg-paper">
      <div className="border-b border-rule bg-paper-2 px-5 py-3">
        <p id="pricing-title" className="label label-brass">
          Fees
        </p>
      </div>
      <dl>
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-rule px-5 py-4 last:border-b-0">
            <dt className="t-small">
              {r.label}
              {r.note && <span className="ink-2 mt-0.5 block text-[0.8125rem]">{r.note}</span>}
            </dt>
            <dd className="shrink-0 text-right">
              {r.amountInr === null ? (
                <span className="placeholder">[Confirm fee]</span>
              ) : (
                <span className="font-serif text-[1.75rem] leading-none tracking-[-0.02em] tnum">{inr(r.amountInr)}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      {site.features.consultation && (
        <p className="t-small ink-2 border-t border-rule px-5 py-3 text-[0.8125rem]">
          To request the {site.consultation.minutes}-minute consultation, tick the option in the form below.
        </p>
      )}
    </section>
  );
}
