import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryBand } from "@/components/EnquiryBand";
import { Glyph } from "@/components/Glyph";
import { FaqList } from "@/components/FaqList";
import { MaskLines } from "@/components/MaskLines";
import { PricingPanel } from "@/components/PricingPanel";
import { QuickEnquiryForm } from "@/components/QuickEnquiryForm";
import { Section } from "@/components/Section";
import { Arrow } from "@/components/Arrow";
import { getPractice, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { splitLines } from "@/lib/text";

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
  { id: "services", label: "Services" },
  { id: "documents", label: "Documents" },
  { id: "clients", label: "Clients" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
];

const KICKER = "label label-brass mb-4";

function Tick() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1 flex-none text-evergreen">
      <path d="M2.5 8.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

export default async function PracticeDetailPage({ params }: { params: Params }) {
  const practice = getPractice((await params).slug);
  if (!practice) notFound();

  const index = site.practiceAreas.findIndex((p) => p.slug === practice.slug);
  const prev = site.practiceAreas[index - 1];
  const next = site.practiceAreas[index + 1];
  const related = practice.related.map((s) => getPractice(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const major = Number(practice.num);

  const glance: [string, string][] = [
    ["Practice area", practice.title],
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
                  Services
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
              <p className="label label-brass">Service</p>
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
              <p className="mt-8">
                <a href="#enquire" className="btn">
                  <span className="btn-label">Enquire about this service</span>
                  <span className="arr" aria-hidden="true" />
                </a>
              </p>
            </div>
            <div className="hidden text-brass lg:col-span-3 lg:col-start-10 lg:block">
              <Glyph slug={practice.slug} size={190} />
            </div>
          </div>
        </div>
      </section>

      {/* BODY: the service on the left, fees and the enquiry form on the right */}
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-16 py-[clamp(48px,7vw,104px)] lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="min-w-0">
          <nav aria-label="On this page" className="-mx-5 mb-14 overflow-x-auto border-y border-rule px-5 lg:mx-0 lg:px-0">
            <ul className="flex gap-5 whitespace-nowrap xl:gap-6">
              {ON_THIS_PAGE.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="label inline-flex min-h-[48px] items-center hover:text-oxblood">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 1 OVERVIEW */}
          <section id="overview" aria-labelledby="overview-h" className="scroll-mt-36">
            <p className={KICKER}>§ 01</p>
            <h2 id="overview-h" className="t-h2">
              Overview
            </h2>
            <p className="t-pull mt-6 max-w-[48ch]">{practice.intro}</p>
            <table className="dl-table mt-10 max-w-[720px]">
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
          <section id="services" aria-labelledby="services-h" className="mt-24 scroll-mt-36">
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

          {/* 3 DOCUMENTS REQUIRED */}
          <section id="documents" aria-labelledby="documents-h" className="mt-24 scroll-mt-36">
            <p className={KICKER}>§ 03</p>
            <h2 id="documents-h" className="t-h2">
              Documents required
            </h2>
            <p className="t-body ink-2 mt-4 max-w-[60ch]">
              The documents usually needed for this service are listed below. This is an indicative list: the firm will confirm exactly
              what your matter needs. Please do not upload documents through this website.
            </p>
            <ul className="mt-10 grid gap-x-10 border-t border-rule md:grid-cols-2">
              {practice.documents.map((doc) => (
                <li key={doc} className="flex gap-3 border-b border-rule py-4">
                  <Tick />
                  <span className="t-body">{doc}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4 WHO WE ACT FOR */}
          <section id="clients" aria-labelledby="clients-h" className="mt-24 scroll-mt-36">
            <p className={KICKER}>§ 04</p>
            <h2 id="clients-h" className="t-h2">
              Who we act for
            </h2>
            <ul className="mt-10 grid grid-cols-2 border-l border-t border-rule sm:grid-cols-3">
              {site.whomWeActFor.map((who, i) => (
                <li key={who} className="border-b border-r border-rule p-5">
                  <p className="label label-brass tnum">{String(i + 1).padStart(2, "0")}</p>
                  <p className="t-h3 mt-6 !text-[1.15rem]">{who}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* 5 HOW WE WORK */}
          <section id="process" aria-labelledby="process-h" className="mt-24 scroll-mt-36">
            <p className={KICKER}>§ 05</p>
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

          {/* 6 FAQ */}
          <section id="faq" aria-labelledby="faq-h" className="mt-24 scroll-mt-36">
            <p className={KICKER}>§ 06</p>
            <h2 id="faq-h" className="t-h2 mb-10">
              Common questions
            </h2>
            <FaqList faqs={site.faqs} />
          </section>
        </div>

        {/* RIGHT SIDEBAR: fees, then the enquiry form. Sticky only on tall screens, where it fits. */}
        <aside id="enquire" aria-label="Fees and enquiry" className="min-w-0 scroll-mt-36 lg:self-start lg:[@media(min-height:1000px)]:sticky lg:[@media(min-height:1000px)]:top-[140px]">
          <div className="space-y-6">
            <PricingPanel practice={practice} />
            <div className="night border border-rule p-5 sm:p-6">
              <QuickEnquiryForm idPrefix="svc" matter={practice.slug} source="service" heading={`Enquire: ${practice.navTitle}`} />
            </div>
          </div>
        </aside>
      </div>

      {/* RELATED */}
      {related.length > 0 && (
        <Section id="related" num="B" label="Related services" tone="paper-2">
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
      <nav aria-label="Services" className="border-t border-rule">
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
