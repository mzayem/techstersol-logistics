import { Container } from "./Container";
import { MileLabel } from "./MileLabel";
import { Button } from "./Button";
import { getSettings, telHref } from "@/lib/settings";

/** Shared "Next exit" final CTA. Async server component (reads settings). */
export async function CtaBand({
  heading = "Ready to run with a dispatcher who works for you?",
  text = "Tell us your equipment, lanes and home time. It takes about 2 minutes.",
  button = "Start with Dispatch Fit",
  href = "/dispatch-fit",
}: {
  heading?: string;
  text?: string;
  button?: string;
  href?: string;
}) {
  const s = await getSettings();
  return (
    <section aria-labelledby="cta-heading" className="tone-dark grain relative overflow-hidden bg-navy text-paper py-20 sm:py-28">
      <Container className="relative z-10">
        <MileLabel className="mb-5">Next exit</MileLabel>
        <h2 id="cta-heading" className="max-w-3xl font-display text-4xl uppercase sm:text-6xl">{heading}</h2>
        <p className="mt-5 max-w-xl text-lg text-mute">{text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href={href}>{button}</Button>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-paper">
            <a className="hover:text-amber" href={telHref(s.phone)}>{s.phone}</a>
            <span aria-hidden className="text-mute">·</span>
            <a className="hover:text-amber" href={`mailto:${s.email}`}>{s.email}</a>
          </p>
        </div>
      </Container>
    </section>
  );
}
