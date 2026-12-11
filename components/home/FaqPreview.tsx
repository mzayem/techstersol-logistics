import { FaqAccordion, Button, Section, SectionHeading } from "@/components/ui";
import { homeFaqs, resolveFaqs } from "@/lib/faq";
import { getSettings } from "@/lib/settings";

export async function FaqPreview() {
  const s = await getSettings();
  const items = resolveFaqs(homeFaqs, s);
  return (
    <Section tone="soft" id="faq" label="09 · FAQ" labelledBy="faq-title">
      <SectionHeading id="faq-title" title="Questions drivers ask first" intro="Short, direct answers on fees, approval, paperwork and how payment works." />
      <FaqAccordion items={items} className="mt-10" />
      <div className="mt-8"><Button href="/faq" variant="link">All questions</Button></div>
    </Section>
  );
}
