import { ogCard, ogSize } from "@/lib/og";

export const alt = "Techstersol Logistics: truck dispatch for owner-operators and small fleets";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Truck dispatch",
    title: "Your truck. Your lanes. Your call.",
    sub: "Dispatch for owner-operators and small fleets, lower 48.",
  });
}
