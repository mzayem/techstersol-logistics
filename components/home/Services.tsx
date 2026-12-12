import Link from "next/link";
import { Card, Section, SectionHeading } from "@/components/ui";
import { equipment } from "@/lib/equipment";
import { EquipmentArt } from "@/components/shared/EquipmentArt";

export function Services() {
  return (
    <Section tone="light" id="services" label="02 · Services" labelledBy="services-title">
      <SectionHeading id="services-title" title="Dispatch for the equipment you run" intro="Six equipment types, one approach: find the load, negotiate the rate, handle the paperwork." />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {equipment.map((e) => (
          <li key={e.slug}>
            <Card as="div" className="relative h-full transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none">
              <div className="-mx-6 -mt-6 mb-5 overflow-hidden sm:-mx-8 sm:-mt-8"><EquipmentArt slug={e.slug} tight caption=" " /></div>
              <p className="mile-label">{e.number}</p>
              <h3 className="mt-3 font-display text-3xl uppercase">
                <Link prefetch href={`/services/${e.slug}`} className="after:absolute after:inset-0 hover:text-amber-ink">{e.name}</Link>
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-mute">{e.shortSpec}</p>
              <p className="mt-4 text-ink-mute">{e.description}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
