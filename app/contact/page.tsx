import type { Metadata } from "next";
import { social } from "@/lib/seo";
import { PageHero, Section, Card, Button } from "@/components/ui";
import { ContactForm, ReachDesk } from "@/components/contact";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Contact the Dispatch Desk",
  description:
    "Call, email or send a message to the Techstersol Logistics dispatch desk. We reply within one business day. Or start with Dispatch Fit and skip the back and forth.",
  alternates: { canonical: "/contact" },
  ...social("Contact the Dispatch Desk", "Call, email or send a message to the Techstersol Logistics dispatch desk. We reply within one business day. Or start with Dispatch Fit and skip the back and forth.", "/contact"),
};

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero
        label="Contact"
        title="Talk to the dispatch desk."
        intro="Questions about dispatch, pricing or getting started? Send us a message or call. Our team replies within one business day."
        crumbs={[{ label: "Contact" }]}
      />
      <Section tone="auto" id="reach" label="01 / 02 · REACH US">
        <div className="grid gap-12 lg:grid-cols-2">
          <ReachDesk settings={settings} />
          <Card>
            <h2 className="font-display text-3xl uppercase">Faster route</h2>
            <p className="mt-4 text-mute">
              Tell us your equipment, lanes and home time in about 2 minutes, and your dispatcher starts with the full picture.
            </p>
            <Button href="/dispatch-fit" className="mt-6">Start with Dispatch Fit</Button>
          </Card>
        </div>
      </Section>
      <Section tone="light" id="message" label="02 / 02 · MESSAGE" containerClassName="max-w-3xl">
        <ContactForm />
      </Section>
    </>
  );
}
