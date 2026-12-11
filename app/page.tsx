import type { Metadata } from "next";
import { CtaBand } from "@/components/ui";
import {
  Hero, WhoWeAre, Services, HotLanes, SpecSheet, HowItWorks,
  LanguageSection, WhyUs, DispatchFitIntro, FaqPreview,
} from "@/components/home";

export const metadata: Metadata = {
  title: { absolute: "Truck Dispatch Service for Owner-Operators | Techstersol Logistics" },
  description:
    "Dedicated truck dispatch for owner-operators and small fleets. No forced dispatch, rate negotiation and paperwork handled. Lower 48. Find your fit.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <Services />
      <HotLanes />
      <SpecSheet />
      <HowItWorks />
      <LanguageSection />
      <WhyUs />
      <DispatchFitIntro />
      <FaqPreview />
      <CtaBand
        heading="Ready to run your own lanes with backup?"
        text="Start Dispatch Fit and talk with a dispatcher who works for you."
        button="Find your dispatch fit"
      />
    </>
  );
}
