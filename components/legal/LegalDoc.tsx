import { Container } from "@/components/ui";

export type LegalSection = { heading: string; body: React.ReactNode };

/** Readable long-form legal layout: title, updated date, numbered sections. */
export function LegalDoc({
  updated,
  sections,
  draftBanner,
}: {
  updated: string;
  sections: LegalSection[];
  draftBanner?: string;
}) {
  return (
    <article className="tone-light bg-paper py-16 text-ink sm:py-24">
      <Container className="max-w-3xl">
        {draftBanner && (
          <p role="note" className="mb-8 border border-ink/30 bg-amber/20 p-4 text-sm font-semibold">
            {draftBanner}
          </p>
        )}
        <p className="text-sm text-ink-mute">Last updated: {updated}</p>
        <div className="mt-8 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-2xl uppercase sm:text-3xl">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-ink-mute">{s.body}</div>
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
