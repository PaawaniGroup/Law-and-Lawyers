import Link from "next/link";
import { site } from "@/content/site";
import { Glyph } from "./Glyph";

const PREVIEW = 4;

/**
 * The practice index as a service directory: each area shows what it covers, not just a title.
 * Hairline rules only; no prices, no calls to action.
 */
export function ServiceDirectory() {
  return (
    <ol aria-label="Practice areas and the work they cover">
      {site.practiceAreas.map((p) => {
        const shown = p.services.slice(0, PREVIEW);
        const more = p.services.length - shown.length;
        return (
          <li key={p.slug} id={p.slug} className="grid gap-x-16 gap-y-8 border-t border-rule py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <div className="flex items-start gap-5">
                <span className="text-ink">
                  <Glyph slug={p.slug} size={44} />
                </span>
                <span className="label label-brass tnum pt-1">{p.num}</span>
              </div>
              <h3 className="t-h2 mt-5">
                <Link href={`/practice/${p.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                  {p.title}
                </Link>
              </h3>
              <p className="t-body ink-2 mt-4 max-w-[46ch]">{p.intro}</p>
              <p className="mt-6">
                <Link href={`/practice/${p.slug}`} className="link">
                  All {p.services.length} areas of work <span className="a">→</span>
                </Link>
              </p>
            </div>
            <ul className="self-start border-t border-rule lg:border-t-0">
              {shown.map((service, i) => (
                <li key={service} className="grid grid-cols-[52px_minmax(0,1fr)] gap-x-3 border-b border-rule py-4 first:lg:border-t">
                  <span className="label label-brass tnum pt-1.5">
                    {Number(p.num)}.{i + 1}
                  </span>
                  <span className="t-body">{service}</span>
                </li>
              ))}
              {more > 0 && (
                <li className="py-4">
                  <Link href={`/practice/${p.slug}`} className="link label">
                    and {more} more <span className="a">→</span>
                  </Link>
                </li>
              )}
            </ul>
          </li>
        );
      })}
      <li aria-hidden="true" className="border-t border-rule" />
    </ol>
  );
}
