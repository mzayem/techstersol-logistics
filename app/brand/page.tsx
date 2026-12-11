import type { Metadata } from "next";
import { BrandKit } from "@/components/brand/BrandKit";

export const metadata: Metadata = {
  title: "Brand kit | Techstersol Logistics",
  robots: { index: false, follow: false },
};

export default function BrandPage() {
  return (
    <main className="min-h-screen bg-[#0B0F14]">
      <BrandKit />
    </main>
  );
}
