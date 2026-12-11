import { equipment, getEquipment } from "@/lib/equipment";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "Techstersol Logistics dispatch by equipment type";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return equipment.map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEquipment(slug);
  return ogCard({
    kicker: "Dispatch for",
    title: e ? `${e.name} dispatch` : "Truck dispatch",
    sub: e ? e.specLine : "Techstersol Logistics",
  });
}
