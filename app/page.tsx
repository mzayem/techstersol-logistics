import type { Metadata } from "next";
import { social } from "@/lib/seo";
import { CtaBand } from "@/components/ui";
import { getSettings } from "@/lib/settings";
import {
  Hero, WhoWeAre, Services, HotLanes, SpecSheet, HowItWorks,
  LanguageSection, WhyUs, DispatchFitIntro, FaqPreview,
} from "@/components/home";

export const metadata: Metadata = {
  title: { absolute: "Truck Dispatch Service for Owner-Operators | Techstersol Logistics" },
  description:
    "Dedicated truck dispatch for owner-operators and small fleets. No forced dispatch, rate negotiation and paperwork handled. Lower 48. Find your fit.",
  alternates: { canonical: "/" },
  ...social("Truck Dispatch Service for Owner-Operators | Techstersol Logistics", "Dedicated truck dispatch for owner-operators and small fleets. No forced dispatch, rate negotiation and paperwork handled. Lower 48. Find your fit.", "/"),
};

export default async function Home() {
  const s = await getSettings();
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: s.companyName,
    url: s.siteUrl,
    logo: `${s.siteUrl}/brand/logo-color.png`,
    description: s.tagline,
    email: s.email,
    telephone: s.phone,
    areaServed: "US",
    parentOrganization: { "@type": "Organization", name: s.parentName },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\u003c") }}
      />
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
