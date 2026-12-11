import type { Metadata } from "next";
import { social } from "@/lib/seo";
import { PageHero, Section, SectionHeading, CtaBand } from "@/components/ui";
import { DispatchDesk } from "@/components/about/DispatchDesk";
import { ValueGrid } from "@/components/about/ValueGrid";
import { RegionList } from "@/components/about/RegionList";
import { LanguageCards } from "@/components/shared/LanguageCards";

export const metadata: Metadata = {
  title: "About Techstersol Logistics | Carrier-First Truck Dispatch",
  description:
    "Techstersol Logistics is a carrier-first truck dispatch service. Your truck, your rules: no forced dispatch, honest rates and paperwork handled. Lower 48.",
  alternates: { canonical: "/about" },
  ...social("About Techstersol Logistics | Carrier-First Truck Dispatch", "Techstersol Logistics is a carrier-first truck dispatch service. Your truck, your rules: no forced dispatch, honest rates and paperwork handled. Lower 48.", "/about"),
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title="Dispatch that works for the driver"
        intro="Techstersol Logistics exists to take the phone calls, the packets and the paperwork off your plate. You keep control of your truck and your week."
        crumbs={[{ label: "About" }]}
      />
      <Section tone="light" id="mission" label="01 / 04 · OUR MISSION">
        <SectionHeading title="Your truck. Your rules." eyebrow="Our mission" />
        <div className="mt-8 grid max-w-5xl gap-6 text-lg text-ink-mute md:grid-cols-2">
          <p>You own the authority, the equipment and the risk. That is why you should make the final call. We put load options in front of you and explain our reasoning. You approve, counter or pass.</p>
          <p>We think a dispatcher earns a fee by saving you time and pushing for better rates. We do that through negotiation, planning and follow-through. We never touch your freight money. You are paid directly by the broker or factoring company.</p>
        </div>
        <DispatchDesk />
      </Section>
      <Section tone="soft" id="values" label="02 / 04 · CARRIER FIRST">
        <SectionHeading title="Carrier first" />
        <ValueGrid />
      </Section>
      <Section tone="light" id="regions" label="03 / 04 · WHERE WE DISPATCH">
        <SectionHeading
          title="Where we dispatch"
          intro="We dispatch across the lower 48. These are the regions our carriers run most, and the freight that moves through them."
        />
        <RegionList />
      </Section>
      <Section tone="auto" id="language" label="04 / 04 · LANGUAGES">
        <SectionHeading title="Talk in your language" className="mb-10" />
        <LanguageCards />
      </Section>
      <CtaBand
        heading="See if we fit your operation"
        text="Tell us about your truck, your lanes and your home time. Start Dispatch Fit and we will take it from there."
        button="Find your dispatch fit"
      />
    </>
  );
}
