import Link from "next/link";
import { Suspense } from "react";
import { Section, SectionHeading } from "@/components/ui";
import { DispatchFitForm, FitFocus, StartArea } from "@/components/fit";
import { LazyMount } from "@/components/fit/LazyMount";
import { getSettings, telHref } from "@/lib/settings";

async function Form() {
  const settings = await getSettings();
  return (
    <DispatchFitForm contact={{ phone: settings.phone, phoneHref: telHref(settings.phone), email: settings.email }} />
  );
}

export function DispatchFitIntro() {
  return (
    <Section tone="navy" id="dispatch-fit" label="08 · Dispatch Fit" labelledBy="fit-title">
      <SectionHeading id="fit-title" title="See if we fit your operation" intro="Dispatch Fit is a short seven-step form. Tell us about your equipment, lanes and home time, and we will tell you if we are the right match." />
      <div className="mt-8">
        <FitFocus>
          <LazyMount fallback={<StartArea />}>
            <Suspense fallback={<StartArea />}>
              <Form />
            </Suspense>
          </LazyMount>
        </FitFocus>
      </div>
      <p className="mt-5 text-sm">
        <Link href="/dispatch-fit?page=1" className="text-accent-text underline-offset-4 hover:underline">Open on its own page</Link>
      </p>
    </Section>
  );
}
