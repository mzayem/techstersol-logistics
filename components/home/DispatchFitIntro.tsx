import { Button, Section, SectionHeading } from "@/components/ui";

export function DispatchFitIntro() {
  return (
    <Section tone="light" id="dispatch-fit" label="08 · Dispatch Fit" labelledBy="fit-title">
      <SectionHeading id="fit-title" title="See if we fit your operation" intro="Dispatch Fit is a short seven-step form. Tell us about your equipment, lanes and home time, and we will tell you if we are the right match." />
      <div className="mt-8"><Button href="/dispatch-fit">Find your dispatch fit</Button></div>
    </Section>
  );
}
