import type { Metadata } from "next";
import { social } from "@/lib/seo";
import { PageHero, Section, SectionHeading, CtaBand } from "@/components/ui";
import { EquipmentCard } from "@/components/services/EquipmentCard";
import { BackOfficeList } from "@/components/services/BackOfficeList";
import { ComparisonTable } from "@/components/services/ComparisonTable";
import { SpecTabs } from "@/components/services/SpecTabs";
import { equipment, specDisclaimer } from "@/lib/equipment";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Truck Dispatch Services by Equipment Type",
  description:
    "Dispatch for dry van, reefer, flatbed, step deck, power only, box truck and hotshot. Rate negotiation, paperwork handled, no forced dispatch.",
  alternates: { canonical: "/services" },
  ...social("Truck Dispatch Services by Equipment Type", "Dispatch for dry van, reefer, flatbed, step deck, power only, box truck and hotshot. Rate negotiation, paperwork handled, no forced dispatch.", "/services"),
};

export default async function ServicesPage() {
  const s = await getSettings();
  return (
    <>
      <PageHero
        label="Services"
        title="Dispatch for every kind of truck we serve"
        intro="Whatever you haul, the approach is the same. We find the load, negotiate the rate and handle the paperwork. You approve every load."
        crumbs={[{ label: "Services" }]}
      />
      <Section tone="light" id="equipment" label="01 / 04 · EQUIPMENT">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {equipment.map((e) => (
            <li key={e.slug}><EquipmentCard item={e} /></li>
          ))}
        </ul>
      </Section>
      <Section tone="soft" id="included" label="02 / 04 · INCLUDED">
        <SectionHeading
          title="Included with every truck"
          intro="No add-on menu. Every carrier gets the full desk."
        />
        <div className="mt-10"><BackOfficeList /></div>
      </Section>
      <Section tone="auto" id="compare" label="03 / 04 · COMPARE">
        <ComparisonTable company={s.companyName} />
      </Section>
      <Section tone="navy" id="spec-sheet" label="04 / 04 · SPEC SHEET">
        <SectionHeading title="Compare equipment" className="mb-10" />
        <SpecTabs items={equipment.map(({ slug, name, specLine, tagline, payload, capacity, typicalFreight, corridors, insurance }) => ({ slug, name, specLine, tagline, payload, capacity, typicalFreight, corridors, insurance }))} disclaimer={specDisclaimer} />
      </Section>
      <CtaBand />
    </>
  );
}
