import { Button, Card, Section, SectionHeading } from "@/components/ui";
import { formatFee, getSettings } from "@/lib/settings";

const checklist = [
  ["Active MC/DOT authority", "Your authority must be active and in good standing."],
  ["Certificate of insurance", "Brokers commonly require $1,000,000 auto liability and $100,000 cargo."],
  ["Signed, current W-9", "Brokers and factoring companies need it on file."],
  ["Notice of Assignment", "Only if you factor. Your factoring company provides it."],
];

export async function HowItWorks() {
  const s = await getSettings();
  const steps = [
    ["Submit your carrier packet", "Send your authority, insurance and tax documents. We check them and get you ready for broker setup."],
    ["Review the dispatch agreement", `Read the terms, ask questions and sign when you are comfortable. ${formatFee(s)}`],
    ["Strategy and lane call", "Talk with your dispatcher about your target weekly gross, operating states, home time and equipment."],
    ["Hit the road", "Your dispatcher sends load options. You approve, pick up, deliver and get paid."],
  ];
  return (
    <Section tone="light" id="how-it-works" label="04 · How it works" labelledBy="how-title">
      <SectionHeading id="how-title" title="Four steps from packet to pickup" intro="No long contracts to decode and no guesswork. Here is how we get you moving." />
      <div className="mt-12 grid gap-10 lg:grid-cols-[3fr_2fr]">
        <ol className="space-y-8">
          {steps.map(([t, d], i) => (
            <li key={t} className="flex gap-5">
              <span className="font-mono text-amber-ink">{String(i + 1).padStart(2, "0")}</span>
              <div><h3 className="font-display text-2xl uppercase">{t}</h3><p className="mt-2 text-ink-mute">{d}</p></div>
            </li>
          ))}
        </ol>
        <Card>
          <h3 className="mile-label mb-5">Carrier packet checklist</h3>
          <ul className="space-y-4">
            {checklist.map(([t, d]) => (<li key={t}><p className="font-semibold">{t}</p><p className="text-ink-mute">{d}</p></li>))}
          </ul>
        </Card>
      </div>
      <div className="mt-10 flex flex-wrap gap-4">
        <Button href="/dispatch-fit">Start with Dispatch Fit</Button>
        <Button href="/contact" variant="ghost">Contact us</Button>
      </div>
    </Section>
  );
}
