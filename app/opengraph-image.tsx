import { ogCard, ogSize } from "@/lib/og";

export const alt = "Techstersol Logistics: truck dispatch for owner-operators and small fleets";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Owner-operators and small fleets",
    title: "Truck dispatch",
    sub: "Lower 48 · No forced dispatch",
  });
}
