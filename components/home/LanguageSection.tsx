import { Button, Section, SectionHeading } from "@/components/ui";
import { LanguageCards } from "@/components/shared/LanguageCards";

const bullets = [
  "Load details, rate cons and changes explained in your language.",
  "Broker calls, setup packets and paperwork handled in English by us.",
  "One dispatcher who knows your truck, your lanes and your home time.",
];

export function LanguageSection() {
  return (
    <Section tone="soft" id="languages" label="06 · Dispatch in your language" labelledBy="lang-title">
      <SectionHeading id="lang-title" title="Dispatch in your language" intro="We handle brokers in English. You can talk to your dispatcher in the language you're most comfortable with." />
      <LanguageCards className="mt-12" />
      <ul className="mt-10 max-w-2xl space-y-3">
        {bullets.map((b) => (
          <li key={b} className="flex gap-3 text-mute"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-amber" />{b}</li>
        ))}
      </ul>
      <div className="mt-10"><Button href="/contact">Talk to a dispatcher</Button></div>
    </Section>
  );
}
