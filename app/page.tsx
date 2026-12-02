import Link from "next/link";
import { Emblem } from "@/components/Emblem";
import { Glyph } from "@/components/Glyph";
import { EnquiryBand } from "@/components/EnquiryBand";
import { HeroMap } from "@/components/HeroMap";
import { JsonLd } from "@/components/JsonLd";
import { MaskLines } from "@/components/MaskLines";
import { OfficePhoto } from "@/components/OfficePhoto";
import { QuickEnquiryForm } from "@/components/QuickEnquiryForm";
import { PartnerCard } from "@/components/PartnerCard";
import { PracticeGrid } from "@/components/PracticeGrid";
import { RevealRule, Wipe } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { getPractice, photos, site } from "@/content/site";
import { pageMeta, personJsonLd } from "@/lib/seo";
import { splitLines } from "@/lib/text";

export const metadata = {
  ...pageMeta({
  title: "Advocates in Roorkee",
  description:
    "A registered partnership of advocates in Roorkee, District Haridwar, advising on property, land and revenue, banking and finance, corporate, GST, income tax and regulatory matters since 2021.",
  path: "/",
  }),
  // The root title template does not apply to the page that shares its segment.
  title: { absolute: `Advocates in Roorkee | ${site.legalName}` },
};

export default function HomePage() {
  const { hero, firm } = site;
  return (
    <>
      {site.partners.map((p) => (
        <JsonLd key={p.slug} data={personJsonLd(p)} />
      ))}

      {/* HERO: headline, enquiry form (visible on arrival), then the supporting text. On small screens the form
          follows the headline; on large screens it sits on the right across both rows. */}
      <section aria-labelledby="hero-heading" className="relative">
        <div className="wrap grid12 items-start gap-y-8 pb-16 pt-6 lg:gap-y-0 lg:pt-6">
          <div className={`col-span-12 lg:row-start-1 ${site.features.heroEnquiry ? "lg:col-span-6" : "lg:col-span-7"}`}>
            <p className="label label-2">{hero.eyebrow}</p>
            <MaskLines
              tag="h1"
              id="hero-heading"
              lines={splitLines(hero.headline, 16)}
              className={`mt-6 ${site.features.heroEnquiry ? "t-display !text-[clamp(2.5rem,5.2vw,4.75rem)]" : "t-display"}`}
            />
          </div>

          {site.features.heroEnquiry ? (
            <div id="enquiry" className="night col-span-12 scroll-mt-24 border border-rule p-5 sm:p-6 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 xl:col-span-5 xl:col-start-8">
              <QuickEnquiryForm />
            </div>
          ) : (
            <div className="col-span-12 mx-auto w-full max-w-[520px] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:max-w-none">
              <div className="night border border-rule p-3 sm:p-5">
                <HeroMap />
              </div>
            </div>
          )}

          <div className={`col-span-12 lg:row-start-2 lg:mt-8 ${site.features.heroEnquiry ? "lg:col-span-6" : "lg:col-span-7"}`}>
            <p className="max-w-[48ch] text-[1.1875rem] leading-[1.6] text-ink-2">{hero.subline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
              {!site.features.heroEnquiry && (
                <Link href="/contact" className="btn">
                  <span className="btn-label">{site.cta.enquiry}</span>
                  <span className="arr" aria-hidden="true" />
                </Link>
              )}
              <Link href="/practice" className="link">
                {site.cta.practice} <span className="a">→</span>
              </Link>
            </div>

            {site.features.consultation && (
              <Link
                href="/contact?consultation=1"
                className="svc-cell mt-10 flex max-w-[520px] items-center justify-between gap-6 border border-rule p-5 no-underline"
              >
                <span>
                  <span className="label label-brass block">{site.consultation.title}</span>
                  <span className="t-small ink-2 mt-1 block">{site.consultation.text}</span>
                </span>
                <span className="t-display !text-[2.25rem] tnum shrink-0" aria-label={`${site.consultation.priceInr} rupees`}>
                  ₹{site.consultation.priceInr}
                </span>
              </Link>
            )}
          </div>
        </div>
        <div className="wrap">
          <div className="hair" />
          <p className="label label-2 tnum py-5">
            {site.constitution} · Reg. No. {site.registrationNo} · Est. {site.established}
          </p>
        </div>
      </section>

      {/* § 01 REGISTRATIONS: what can be registered, and where to go for it */}
      <Section id="registrations" num="01" label="Registrations" tone="paper-2">
        <p className="t-h3 ink-2 mb-10 max-w-[40ch]">Registrations and filings the firm assists with.</p>
        <ul className="grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
          {site.registrationsHub.map((item, i) => {
            const area = getPractice(item.slug);
            return (
              <li key={item.label} className="border-b border-r border-rule">
                <Link href={`/practice/${item.slug}`} className="svc-cell group flex h-full min-h-[190px] flex-col justify-between gap-6 p-5">
                  <span className="flex items-start justify-between gap-3">
                    <span className="label label-brass tnum">{String(i + 1).padStart(2, "0")}</span>
                    {area && (
                      <span className="text-ink">
                        <Glyph slug={area.slug} size={36} />
                      </span>
                    )}
                  </span>
                  <span>
                    <span className="t-h3 block !text-[1.1rem] !leading-snug">{item.label}</span>
                    <span className="label label-2 mt-3 block">
                      {area?.shortTitle} <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* § 01 THE FIRM */}
      <Section id="firm" num="02" label="The Firm">
        <RevealRule />
        <div className="mt-8 grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <p className="t-pull max-w-[44ch] sm:max-w-[52ch]">{firm.intro}</p>
            <p className="mt-10">
              <Link href="/firm" className="link">
                {site.cta.moreFirm} <span className="a">→</span>
              </Link>
            </p>
          </div>
          <OfficePhoto
            photo={photos.corridor}
            ratio="aspect-[4/5]"
            position="45% 50%"
            caption="The office · Ganga Enclave, Roorkee"
          />
        </div>
      </Section>

      {/* § 02 PRACTICE */}
      <Section id="practice" num="03" label="Practice" tone="paper-2">
        <p className="t-h3 ink-2 mb-10 max-w-[40ch]">{site.practiceIntro}</p>
        <PracticeGrid />
      </Section>

      {/* § 03 WHOM WE ACT FOR */}
      <Section id="clients" num="04" label="Whom we act for" tone="night">
        <div className="grid items-center gap-x-16 gap-y-12 md:grid-cols-[minmax(0,1fr)_360px]">
          <ul className="flex flex-wrap font-serif text-[clamp(1.375rem,2.6vw,2.125rem)] leading-[1.35] tracking-[-0.01em]">
            {site.whomWeActFor.map((who, i) => (
              <li key={who} className="whitespace-nowrap">
                {who}
                {i < site.whomWeActFor.length - 1 && (
                  <span aria-hidden="true" className="mx-[0.55em] text-brass-ink">
                    ·
                  </span>
                )}
                <span className="sr-only">, </span>
              </li>
            ))}
          </ul>
          {site.features.heroEnquiry ? (
            <div className="mx-auto w-full max-w-[360px]">
              <HeroMap />
            </div>
          ) : (
            <Emblem name="portico" size={280} className="mx-auto text-brass" />
          )}
        </div>
      </Section>

      {/* § 04 HOW WE WORK */}
      <Section id="method" num="05" label="How we work">
        <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {site.howWeWork.map((step, i) => (
            <li key={step.num}>
              <RevealRule delay={i * 0.12} />
              <p className="label label-brass tnum mt-5">{step.num}</p>
              <h3 className="t-h3 mt-3">{step.title}</h3>
              <p className="t-small ink-2 mt-3 max-w-[32ch]">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* § 05 PARTNERS */}
      <Section id="partners" num="06" label="Partners" tone="paper-2">
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
          <PartnerCard partner={site.partners[0]} />
          <PartnerCard partner={site.partners[1]} className="md:mt-20" />
        </div>
        <p className="mt-16">
          <Link href="/partners" className="link">
            About the partners <span className="a">→</span>
          </Link>
        </p>
      </Section>

      {/* § 06 PRINCIPLES */}
      <Section id="principles" num="07" label="Principles" tone="night">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_230px]">
          <Wipe>
            <ol className="ledger ledger-margin border-t border-rule lg:pl-14">
              {firm.principles.map((pr, i) => (
                <li
                  key={pr.name}
                  className="ledger-row grid items-center gap-x-6 gap-y-1 py-5 md:grid-cols-[56px_minmax(0,0.9fr)_minmax(0,1.6fr)] md:py-0"
                >
                  <span className="label label-brass tnum">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3">{pr.name}</h3>
                  <p className="t-body ink-2">{pr.text.charAt(0).toUpperCase() + pr.text.slice(1)}</p>
                </li>
              ))}
            </ol>
          </Wipe>
          <Emblem name="scales" size={230} className="mx-auto hidden self-start text-brass lg:block" />
        </div>
      </Section>

      <EnquiryBand perf />
    </>
  );
}
