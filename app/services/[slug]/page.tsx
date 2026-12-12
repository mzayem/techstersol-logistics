import type { Metadata } from "next";
import { social } from "@/lib/seo";
import { notFound } from "next/navigation";
import { PageHero, Section, SectionHeading, CtaBand, Button } from "@/components/ui";
import { EquipmentCard } from "@/components/services/EquipmentCard";
import { BackOfficeList } from "@/components/services/BackOfficeList";
import { SpecSheet } from "@/components/services/SpecSheet";
import { GettingStarted } from "@/components/services/GettingStarted";
import { equipment, getEquipment, otherEquipmentFor, dispatchFitHref, specDisclaimer } from "@/lib/equipment";
import { getSettings } from "@/lib/settings";

type Props = { params: Promise<{ slug: string }> };

// Every slug is prerendered and service links use `prefetch`, so navigation is already instant.
// A Suspense wrapper would satisfy the validator but turn unknown slugs into soft 404s.
export const instant = false;

export function generateStaticParams() {
  return equipment.map((e) => ({ slug: e.slug }));
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = getEquipment(slug);
  if (!e) return {};
  const s = await getSettings();
  return {
    title: e.seoTitle,
    description: e.metaDescription(s.phone),
    alternates: { canonical: `/services/${e.slug}` },
    ...social(e.seoTitle, e.metaDescription(s.phone), `/services/${e.slug}`),
  };
}

export default async function EquipmentPage({ params }: Props) {
  const { slug } = await params;
  const e = getEquipment(slug);
  if (!e) notFound();
  const st = await getSettings();
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${e.name} dispatch`,
      serviceType: "Truck dispatch",
      description: e.tagline,
      areaServed: "US",
      provider: { "@type": "Organization", name: st.companyName, url: st.siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: st.siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${st.siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: e.name, item: `${st.siteUrl}/services/${e.slug}` },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\u003c") }} />
      <PageHero
        label={e.specLine}
        title={`${e.name} Dispatch`}
        intro={e.tagline}
        crumbs={[{ label: "Services", href: "/services" }, { label: e.name }]}
      />
      <Section tone="light" id="how" label={`${e.number} · ${e.name.toUpperCase()}`}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title={`How we dispatch ${e.name}`} />
            <p className="mt-6 text-lg text-ink-mute">{e.howWeDispatch}</p>
          </div>
          <div>
            <h3 className="font-display text-2xl uppercase">What we handle</h3>
            <ul className="mt-4">
              {e.whatWeHandle.map((w) => (
                <li key={w} className="hairline-b flex gap-3 py-4">
                  <span aria-hidden className="mt-2 size-2 shrink-0 bg-amber-ink" />
                  {w}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={dispatchFitHref(e.slug)}>Put this rig to work</Button>
              <Button href="/contact" variant="ghost">Ask a question</Button>
            </div>
          </div>
        </div>
      </Section>
      <Section tone="soft" id="spec" label="SPEC SHEET">
        <SpecSheet title={e.specSheetTitle} rows={e.specRows} disclaimer={specDisclaimer} />
      </Section>
      <Section tone="auto" id="back-office" label="WHAT YOU DON’T HAVE TO DO">
        <SectionHeading
          title="Back office, handled"
          intro="You drive. We take care of the desk work that comes with every load."
        />
        <div className="mt-10"><BackOfficeList /></div>
      </Section>
      <Section tone="light" id="getting-started" label="GETTING STARTED">
        <SectionHeading title="Getting started" className="mb-10" />
        <GettingStarted />
      </Section>
      <Section tone="soft" id="other" label="OTHER EQUIPMENT">
        <SectionHeading title="Other equipment" className="mb-10" />
        <ul className="grid gap-4 md:grid-cols-3">
          {otherEquipmentFor(e).map((o) => (
            <li key={o.slug}><EquipmentCard item={o} /></li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
