import { EnquiryBand } from "@/components/EnquiryBand";
import { PageHero } from "@/components/PageHero";
import { Emblem } from "@/components/Emblem";
import { FaqList } from "@/components/FaqList";
import { ServiceDirectory } from "@/components/ServiceDirectory";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Practice areas",
  description:
    "Property title verification, RERA, land and revenue, banking and finance documentation, corporate and commercial law, GST, income tax, contracts, trademarks and registrations. Advocates in Roorkee, Haridwar and Uttarakhand.",
  path: "/practice",
});

export default function PracticePage() {
  return (
    <>
      <PageHero eyebrow="Practice" title="Twelve areas of practice." lead={site.practiceIntro} aside={<Emblem name="portico" size={230} />} />
      <Section id="index" num="01" label="Index">
        <p className="label label-2 tnum mb-10">
          {site.practiceAreas.length} areas of practice · {site.practiceAreas.reduce((n, p) => n + p.services.length, 0)} areas of work
        </p>
        <ServiceDirectory />
      </Section>
      <Section id="faq" num="02" label="Common questions" tone="paper-2">
        <FaqList faqs={site.faqs} />
      </Section>
      <EnquiryBand />
    </>
  );
}
