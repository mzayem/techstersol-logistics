import { Card } from "@/components/ui";

const steps = [
  ["Lane strategy", "We learn where you like to run and where you want to be home. Then we plan loads that fit."],
  ["Driver approval", "Every rate, lane and schedule goes to you first. No forced dispatch."],
  ["Back-office freedom", "Setup packets, rate confirmations, invoices and BOLs are handled for you."],
];

export function DispatchDesk() {
  return (
    <ol className="mt-12 grid gap-4 md:grid-cols-3">
      {steps.map(([t, d], i) => (
        <Card key={t} as="li">
          <span className="mile-label !text-xs">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 font-display text-2xl uppercase">{t}</h3>
          <p className="mt-2 text-ink-mute">{d}</p>
        </Card>
      ))}
    </ol>
  );
}
