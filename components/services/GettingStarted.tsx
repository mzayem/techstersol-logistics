import { Button } from "@/components/ui";

const steps = [
  ["Submit your carrier packet.", "Send your MC/DOT authority, certificate of insurance, W-9, and a Notice of Assignment if you factor."],
  ["Review the dispatch agreement.", "Read it through and ask us anything before you sign."],
  ["Strategy & lane call.", "We talk through your weekly gross target, operating states, home time and equipment."],
  ["Hit the road.", "You approve loads, pick up and deliver. You get paid while we do the back office."],
];
const checklist = [
  ["MC/DOT authority.", "Your active operating authority, in your name."],
  ["Certificate of insurance.", "Brokers commonly require $1,000,000 auto liability and $100,000 cargo."],
  ["W-9.", "Signed and current."],
  ["Notice of Assignment (NOA).", "Only if you factor."],
];

export function GettingStarted() {
  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <ol className="space-y-6">
        {steps.map(([t, d], i) => (
          <li key={t} className="flex gap-5">
            <span className="mile-label !text-base">{String(i + 1).padStart(2, "0")}</span>
            <p><strong>{t}</strong> <span className="text-mute lt:text-ink-mute">{d}</span></p>
          </li>
        ))}
      </ol>
      <div className="hairline bg-white p-6 sm:p-8">
        <h3 className="font-display text-2xl uppercase">Carrier packet checklist</h3>
        <ul className="mt-5 space-y-4">
          {checklist.map(([t, d]) => (
            <li key={t} className="flex gap-3">
              <span aria-hidden className="mt-2 size-2 shrink-0 bg-amber-ink" />
              <p><strong>{t}</strong> <span className="text-mute lt:text-ink-mute">{d}</span></p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/dispatch-fit">Start with Dispatch Fit</Button>
          <Button href="/contact" variant="ghost">Contact us</Button>
        </div>
      </div>
    </div>
  );
}
