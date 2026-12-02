import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Emblem } from "@/components/Emblem";
import { EnquiryBand } from "@/components/EnquiryBand";
import { Glyph } from "@/components/Glyph";
import { FaqList } from "@/components/FaqList";
import { MaskLines } from "@/components/MaskLines";
import { Portrait } from "@/components/Portrait";
import { Section } from "@/components/Section";
import { Arrow } from "@/components/Arrow";
import { getPractice, partnersFor, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { splitLines } from "@/lib/text";
import type { EmblemName } from "@/lib/emblems";

/** Which line drawing sits beside each practice area. */
const EMBLEM_FOR: Record<string, EmblemName> = {
  "property-real-estate": "portico",
  "land-revenue": "file",
  "banking-finance": "book",
  "corporate-commercial": "portico",
  "regulatory-compliance": "file",
  gst: "scales",
  "income-tax": "scales",
  "contracts-documentation": "book",
  "intellectual-property": "gavel",
  registrations: "file",
};

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => site.practiceAreas.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const practice = getPractice((await params).slug);
  if (!practice) return {};
  return pageMeta({
    title: practice.seoTitle,
    description: `${practice.intro} The Law & Lawyers, advocates in Roorkee, District Haridwar, Uttarakhand.`,
    path: `/practice/${practice.slug}`,
  });
}

const ON_THIS_PAGE = [
  { id: "overview", label: "Overview" },
  { id: "services", label: "What we handle" },
  { id: "clients", label: "Who we act for" },
  { id: "process", label: "How we work" },
  { id: "team", label: "Partners" },
  { id: "faq", label: "Common questions" },
];

const KICKER = "label label-brass mb-4";

export default async function PracticeDetailPage({ params }: { params: Params }) {
  const practice = getPractice((await params).slug);
  if (!practice) notFound();

  const index = site.practiceAreas.findIndex((p) => p.slug === practice.slug);
  const prev = site.practiceAreas[index - 1];
  const next = site.practiceAreas[index + 1];
  const related = practice.related.map((s) => getPractice(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const partners = partnersFor(practice);
  const isFirm = practice.leads.includes("firm");
  const major = Number(practice.num);
  const handledBy = isFirm ? "The firm" : partners.map((p) => p.shortName).join(", ");

  const glance: [string, string][] = [
    ["Practice area", practice.title],
    ["Handled by", handledBy],
    ["Areas of work", String(practice.services.length)],
    ["Office", "Roorkee, District Haridwar, Uttarakhand"],
    ["Areas served", "Roorkee · Haridwar · Uttarakhand"],
  ];

  return (
    <>
      {/* HERO (night): breadcrumb, numeral, title, intro, large glyph */}
      <section aria-labelledby="page-title" className="night border-y border-rule">
        <div className="wrap py-[clamp(48px,7vw,104px)]">
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="label label-2 flex flex-wrap items-center gap-x-3 gap-y-1">
              <li>
                <Link href="/" className="link link-quiet">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/practice" className="link link-quiet">
                  Practice
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {practice.shortTitle}
              </li>
            </ol>
          </nav>
          <div className="grid12 items-center gap-y-8">
            <div className="col-span-12 lg:col-span-2">
              <p className="label label-brass">Practice area</p>
              <p
                aria-hidden="true"
                className="tnum mt-4 font-serif-italic italic leading-none tracking-[-0.04em] text-brass-ink"
                style={{ fontSize: "clamp(4.5rem, 9vw, 8rem)" }}
              >
                {practice.num}
              </p>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-4">
              <div className="text-brass-ink lg:hidden">
                <Glyph slug={practice.slug} size={56} />
              </div>
              <MaskLines tag="h1" id="page-title" lines={splitLines(practice.title, 24)} className="t-h1 mt-8 lg:mt-0" />
              <p className="t-pull mt-8 max-w-[44ch] text-ink-2">{practice.intro}</p>
              <p className="label label-2 mt-8">
                {practice.services.length} areas of work · {handledBy}
              </p>
            </div>
            <div className="hidden text-brass lg:col-span-3 lg:col-start-10 lg:block">
              <Glyph slug={practice.slug} size={190} />
            </div>
          </div>
        </div>
      </section>

      {/* BODY: side navigation + sections */}
      <div className="wrap grid12 gap-y-12 py-[clamp(56px,8vw,112px)]">
        <aside className="col-span-12 lg:col-span-3" aria-label="On this page">
          <div className="lg:sticky lg:top-[104px]">
            {/* small screens: a scrolling strip */}
            <nav className="-mx-5 overflow-x-auto border-b border-rule px-5 lg:hidden" aria-label="On this page">
              <ul className="flex gap-7 whitespace-nowrap">
                {ON_THIS_PAGE.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="label inline-flex min-h-[44px] items-center">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* large screens: a sticky panel */}
            <div className="hidden lg:block">
              <p className={`${KICKER} border-t border-brass pt-3`}>On this page</p>
              <ol className="border-t border-rule">
                {ON_THIS_PAGE.map((item, i) => (
                  <li key={item.id} className="border-b border-rule">
                    <a href={`#${item.id}`} className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-2 py-2.5 hover:bg-paper-2">
                      <span className="label label-brass tnum">{String(i + 1).padStart(2, "0")}</span>
                      <span className="t-small">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>

              <p className={`${KICKER} mt-10 border-t border-brass pt-3`}>All practice areas</p>
              <ul className="border-t border-rule">
                {site.practiceAreas.map((p) => (
                  <li key={p.slug} className="border-b border-rule">
                    <Link
                      href={`/practice/${p.slug}`}
                      aria-current={p.slug === practice.slug ? "page" : undefined}
                      className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-2 py-2 hover:bg-paper-2 aria-[current=page]:font-medium"
                    >
                      <span className="label label-brass tnum">{p.num}</span>
                      <span className="t-small">{p.shortTitle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <div className="col-span-12 lg:col-span-9 lg:pl-8 xl:pl-14">
          {/* 1 OVERVIEW */}
          <section id="overview" aria-labelledby="overview-h" className="scroll-mt-28">
            <p className={KICKER}>§ 01</p>
            <h2 id="overview-h" className="t-h2">
              Overview
            </h2>
            <p className="t-pull mt-6 max-w-[48ch]">{practice.intro}</p>
            <table className="dl-table mt-10 max-w-[760px]">
              <caption className="sr-only">{practice.title} at a glance</caption>
              <tbody>
                {glance.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row" className="label">
                      {label}
                    </th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 2 WHAT WE HANDLE */}
          <section id="services" aria-labelledby="services-h" className="mt-24 scroll-mt-28">
            <p className={KICKER}>§ 02</p>
            <h2 id="services-h" className="t-h2">
              What we handle
            </h2>
            <ol className="mt-10 grid border-l border-t border-rule sm:grid-cols-2">
              {practice.services.map((service, i) => (
                <li key={service} className="svc-cell border-b border-r border-rule p-6">
                  <p className="label label-brass tnum">
                    {major}.{i + 1}
                  </p>
                  <p className="t-body mt-4">{service}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 3 WHO WE ACT FOR */}
          <section id="clients" aria-labelledby="clients-h" className="mt-24 scroll-mt-28">
            <p className={KICKER}>§ 03</p>
            <h2 id="clients-h" className="t-h2">
              Who we act for
            </h2>
            <ul className="mt-10 grid border-l border-t border-rule sm:grid-cols-2 xl:grid-cols-5">
              {site.whomWeActFor.map((who, i) => (
                <li key={who} className="border-b border-r border-rule p-5">
                  <p className="label label-brass tnum">{String(i + 1).padStart(2, "0")}</p>
                  <p className="t-h3 mt-6 !text-[1.15rem]">{who}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* 4 HOW WE WORK */}
          <section id="process" aria-labelledby="process-h" className="mt-24 scroll-mt-28">
            <p className={KICKER}>§ 04</p>
            <h2 id="process-h" className="t-h2">
              How we work
            </h2>
            <ol className="rail mt-10">
              {site.howWeWork.map((step) => (
                <li key={step.num}>
                  <p className="label label-brass tnum">Step {step.num}</p>
                  <h3 className="t-h3 mt-2">{step.title}</h3>
                  <p className="t-body ink-2 mt-2 max-w-[56ch]">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 5 PARTNERS */}
          <section id="team" aria-labelledby="team-h" className="mt-24 scroll-mt-28">
            <p className={KICKER}>§ 05</p>
            <h2 id="team-h" className="t-h2">
              {isFirm ? "The partners" : partners.length === 1 ? "Partner" : "Partners"}
            </h2>
            {isFirm && <p className="t-body ink-2 mt-4">This area is handled by the firm.</p>}
            <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {partners.map((p) => (
                <li key={p.slug} className="border-t border-rule pt-6">
                  <Link href={`/partners/${p.slug}`} className="group flex items-start gap-5">
                    <span className="block w-20 shrink-0">
                      <Portrait partner={p} small sizes="80px" />
                    </span>
                    <span>
                      <span className="link block !py-0 font-serif text-2xl leading-tight">{p.shortName}</span>
                      <span className="t-small ink-2 mt-1 block">{p.designation}</span>
                      <span className="label label-brass tnum mt-3 block">Enrolment No. {p.enrolmentNo}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* 6 FAQ */}
          <section id="faq" aria-labelledby="faq-h" className="mt-24 scroll-mt-28">
            <p className={KICKER}>§ 06</p>
            <h2 id="faq-h" className="t-h2 mb-10">
              Common questions
            </h2>
            <FaqList faqs={site.faqs} />
          </section>
        </div>
      </div>

      {/* RELATED */}
      {related.length > 0 && (
        <Section id="related" num="B" label="Related practice" tone="paper-2">
          <ul className="grid gap-x-10 md:grid-cols-2 xl:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="border-t border-rule">
                <Link href={`/practice/${r.slug}`} className="flex items-start gap-5 py-5 hover:bg-paper">
                  <span className="mt-0.5 text-ink">
                    <Glyph slug={r.slug} size={28} />
                  </span>
                  <span className="flex-1">
                    <span className="label label-brass tnum block">{r.num}</span>
                    <span className="t-h3 mt-1 block !text-[1.25rem]">{r.title}</span>
                    <span className="t-small ink-2 mt-2 block">{r.intro}</span>
                  </span>
                  <Arrow className="mt-1 hidden sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <EnquiryBand />

      {/* PREVIOUS / NEXT */}
      <nav aria-label="Practice areas" className="border-t border-rule">
        <div className="wrap grid md:grid-cols-2">
          {prev ? (
            <Link href={`/practice/${prev.slug}`} className="block py-10 hover:bg-paper-2 md:pr-8">
              <span className="label label-2 block">← Previous · {prev.num}</span>
              <span className="t-h3 mt-2 block">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/practice/${next.slug}`} className="block border-t border-rule py-10 hover:bg-paper-2 md:border-l md:border-t-0 md:pl-8 md:text-right">
              <span className="label label-2 block">Next · {next.num} →</span>
              <span className="t-h3 mt-2 block">{next.title}</span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
