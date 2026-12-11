import { Button, Card, Section, SectionHeading } from "@/components/ui";

const desk = [
  ["Lane strategy", "We learn where you like to run and where you want to be home. Then we plan loads that fit, instead of chasing whatever is posted."],
  ["Driver approval", "Every rate, lane and schedule goes to you first. You say yes, counter or pass. There is no forced dispatch."],
  ["Back-office freedom", "Setup packets, rate confirmations, invoices and BOLs are our job. You get your evenings back."],
];

export function WhoWeAre() {
  return (
    <Section tone="soft" id="who-we-are" label="01 · Who we are" labelledBy="who-title">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading id="who-title" title="Dispatch built around the driver" />
          <p className="mt-6 text-lg text-mute">You know the grind. Fuel eats the margin. Brokers post low-ball rates and hope you take them. Empty miles pile up between loads. Then the paperwork starts, and it follows you home.</p>
          <p className="mt-4 text-lg text-mute">We take on the part of the job that happens on the phone and at the keyboard. You keep the part that happens on the road. We bring you options, you decide, and nothing is booked without your approval.</p>
          <blockquote className="mt-8 border-l-2 border-amber pl-5 font-display text-2xl uppercase sm:text-3xl">
            “A dispatcher works for the driver. Never the other way around.”
          </blockquote>
          <Button href="/about" variant="link" className="mt-6">More about Techstersol Logistics</Button>
        </div>
        <Card>
          <h3 className="mile-label mb-6">Dispatch desk</h3>
          <ol className="space-y-6">
            {desk.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="font-mono text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                <div><p className="font-semibold">{t}</p><p className="mt-1 text-mute">{d}</p></div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </Section>
  );
}
