import type { Metadata } from "next";
import { social } from "@/lib/seo";
import { PageHero, Section, FaqAccordion, Button, CtaBand } from "@/components/ui";
import { faqs, faqGroups, resolveFaqs } from "@/lib/faq";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Truck Dispatch FAQ: Pay, Fees & Setup",
  description:
    "Straight answers on documents, new MC authorities, rates, paperwork, pay and cost. How Techstersol Logistics dispatches owner-operators and fleets in the lower 48.",
  alternates: { canonical: "/faq" },
  ...social("Truck Dispatch FAQ: Pay, Fees & Setup", "Straight answers on documents, new MC authorities, rates, paperwork, pay and cost. How Techstersol Logistics dispatches owner-operators and fleets in the lower 48.", "/faq"),
};

export default async function FaqPage() {
  const settings = await getSettings();
  const resolved = resolveFaqs(faqs, settings);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: resolved.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        label="FAQ"
        title="Straight answers about dispatch."
        intro="How we work, what we need from you, and how you get paid. If your question isn’t here, ask us."
        crumbs={[{ label: "FAQ" }]}
      />
      {faqGroups.map((group, i) => (
        <Section
          key={group}
          tone={i % 2 === 0 ? "light" : "soft"}
          id={group.toLowerCase().replace(/[^a-z]+/g, "-")}
          label={`0${i + 1} / 0${faqGroups.length} · ${group.toUpperCase()}`}
        >
          <h2 className="mb-8 font-display text-3xl uppercase sm:text-4xl">{group}</h2>
          <FaqAccordion items={resolved.filter((f) => f.group === group)} />
        </Section>
      ))}
      <Section tone="auto" id="still">
        <h2 className="font-display text-3xl uppercase sm:text-4xl">Still have a question?</h2>
        <p className="mt-4 max-w-xl text-mute">Call, email or send a message. We reply within one business day.</p>
        <Button href="/contact" className="mt-6">Contact us</Button>
      </Section>
      <CtaBand />
    </>
  );
}
