import type { Metadata } from "next";
import { social } from "@/lib/seo";
import { Suspense } from "react";
import { PageHero, Section, FaqAccordion, CtaBand } from "@/components/ui";
import { FitSteps, StartArea, DispatchFitForm, FitFocus } from "@/components/fit";
import { getEquipment, resolveEquipmentSlug } from "@/lib/equipment";
import { faqs, resolveFaqs } from "@/lib/faq";
import { getSettings, telHref } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Dispatch Fit: Build Your Dispatch Profile",
  description:
    "Tell us your equipment, lanes and home time in about 2 minutes. Get matched with a dispatcher for your truck. Lower 48, owner-operators and fleets.",
  alternates: { canonical: "/dispatch-fit" },
  ...social("Dispatch Fit: Build Your Dispatch Profile", "Tell us your equipment, lanes and home time in about 2 minutes. Get matched with a dispatcher for your truck. Lower 48, owner-operators and fleets.", "/dispatch-fit"),
};

async function Start({ searchParams }: { searchParams: Promise<{ equipment?: string | string[] }> }) {
  const settings = await getSettings();
  const { equipment } = await searchParams;
  const raw = Array.isArray(equipment) ? equipment[0] : equipment;
  const slug = resolveEquipmentSlug(raw);
  return (
    <DispatchFitForm
      preselect={slug ? getEquipment(slug)?.name : undefined}
      contact={{ phone: settings.phone, phoneHref: telHref(settings.phone), email: settings.email }}
    />
  );
}

export default async function DispatchFitPage({
  searchParams,
}: {
  searchParams: Promise<{ equipment?: string | string[] }>;
}) {
  const settings = await getSettings();
  const mini = resolveFaqs(
    ["documents", "new-mc", "after-fit"].map((id) => faqs.find((f) => f.id === id)!),
    settings,
  );
  return (
    <>
      <PageHero
        label="Dispatch Fit · about 2 minutes"
        title="Tell us how you run. We’ll plan around it."
        intro="Dispatch Fit is a planning tool, not a load board. It shows no loads and promises no rates. It gives your dispatcher a clear picture of your truck, your lanes and your home time before the first call."
        crumbs={[{ label: "Dispatch Fit" }]}
      />
      <Section tone="navy" id="start" label="01 / 03 · START">
        <FitFocus>
          <Suspense fallback={<StartArea />}>
            <Start searchParams={searchParams} />
          </Suspense>
        </FitFocus>
      </Section>
      <Section tone="dark" id="steps" label="02 / 03 · WHAT TO EXPECT">
        <h2 className="mb-8 font-display text-3xl uppercase sm:text-4xl">Seven short steps</h2>
        <FitSteps />
        <p className="mt-8 max-w-2xl text-mute">
          Your answers stay on this page until you send them. We don’t share your details for marketing, and nothing starts until you approve a written dispatch agreement.
        </p>
      </Section>
      <Section tone="light" id="before" label="03 / 03 · BEFORE YOU SEND">
        <h2 className="mb-8 font-display text-3xl uppercase sm:text-4xl">Before you send</h2>
        <FaqAccordion items={mini.map((f) => (f.id === "documents" ? { ...f, answer: "To start dispatching you need active MC/DOT authority, a certificate of insurance, and a signed W-9. Brokers commonly require $1M auto liability and $100K cargo coverage. If you use a factoring company, we also need your Notice of Assignment. You don’t need them to send a profile." } : f.id === "new-mc" ? { ...f, answer: "Yes. We work with new MC authorities under 90 days. Some brokers require 90 days of authority, but many don’t. We target the ones that don’t. You can mark “New MC, under 90 days” in step 2." } : { ...f, answer: "Our team reviews it. A dispatcher then contacts you by your preferred method within one business day. You talk through your equipment, lanes and home time. If it’s a fit, you get a written dispatch agreement with the fee explained up front. Nothing starts until you sign it." }))} />
      </Section>
      <CtaBand />
    </>
  );
}
