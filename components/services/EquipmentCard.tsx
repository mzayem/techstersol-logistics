import { Card, Button, MileLabel } from "@/components/ui";
import { EquipmentArt } from "@/components/shared/EquipmentArt";
import { dispatchFitHref, type Equipment } from "@/lib/equipment";

export function EquipmentCard({ item }: { item: Equipment }) {
  return (
    <Card as="article" className="flex h-full flex-col transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none">
      <div className="-mx-6 -mt-6 mb-5 overflow-hidden sm:-mx-8 sm:-mt-8"><EquipmentArt slug={item.slug} tight caption=" " /></div>
      <MileLabel className="md:min-h-8">{`${item.number} · ${item.specLine}`}</MileLabel>
      <h3 className="mt-3 font-display text-3xl uppercase">{item.name}</h3>
      <p className="mt-3 flex-1 text-mute lt:text-ink-mute">{item.servicesDescription}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button prefetch href={`/services/${item.slug}`} variant="link">{item.name} dispatch</Button>
        <Button href={dispatchFitHref(item.slug)} variant="link">Find your fit</Button>
      </div>
    </Card>
  );
}
