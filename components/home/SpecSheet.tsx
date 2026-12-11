import { Section, SectionHeading } from "@/components/ui";
import { equipment, specDisclaimerLong } from "@/lib/equipment";
import { SpecTabs, type SpecTabItem } from "./SpecTabs";

export function SpecSheet() {
  const items: SpecTabItem[] = equipment.map((e) => ({
    slug: e.slug, name: e.name, title: e.specSheetTitle, description: e.tagline,
    rows: [
      { label: "Payload", detail: e.payload },
      { label: "Capacity", detail: e.capacity },
      { label: "Typical freight", detail: e.typicalFreight },
      { label: "Common corridors", detail: e.corridors },
      { label: "Insurance", detail: e.insurance },
    ],
  }));
  return (
    <Section tone="navy" id="spec-sheet" label="04 · Spec sheet" labelledBy="spec-title">
      <SectionHeading id="spec-title" title="Know your rig before you book" intro="Compare trailer length, weight and cargo by equipment type, so you can see what fits your truck." />
      <SpecTabs items={items} />
      <p className="mt-6 text-sm text-mute">{specDisclaimerLong}</p>
    </Section>
  );
}
