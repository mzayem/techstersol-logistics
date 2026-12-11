import { Card } from "@/components/ui";
import { regions, anywhereRegion } from "@/lib/regions";

export function RegionList() {
  return (
    <>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {regions.map((r) => (
          <Card as="li" key={r.id}>
            <h3 className="font-display text-2xl uppercase">{r.name}</h3>
            <p className="mt-2 text-ink-mute">{r.description}</p>
            <p className="mt-4 text-sm"><strong>Cities:</strong> {r.hubs.join(", ")}</p>
          </Card>
        ))}
      </ul>
      <p className="mt-6"><strong>Also:</strong> {anywhereRegion.name}</p>
    </>
  );
}
