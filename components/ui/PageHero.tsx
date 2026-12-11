import { Container } from "./Container";
import { MileLabel } from "./MileLabel";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Button } from "./Button";

export type HeroCta = { label: string; href: string; variant?: "primary" | "ghost" };

/** Hero used by every inner page. Renders the page's single <h1>. */
export function PageHero({
  label,
  title,
  intro,
  crumbs,
  ctas,
  children,
}: {
  label?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs?: Crumb[];
  ctas?: HeroCta[];
  children?: React.ReactNode;
}) {
  return (
    <header className="tone-auto grain relative overflow-hidden bg-surface text-body pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,rgba(245,165,36,0.14),transparent_70%)]" />
      <Container className="relative z-10">
        {crumbs && <div className="mb-8"><Breadcrumbs items={crumbs} /></div>}
        {label && <MileLabel className="mb-5">{label}</MileLabel>}
        <h1 className="max-w-4xl font-display text-5xl uppercase sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-mute sm:text-xl">{intro}</p>}
        {ctas && ctas.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {ctas.map((c) => (
              <Button key={c.href + c.label} href={c.href} variant={c.variant ?? "primary"}>
                {c.label}
              </Button>
            ))}
          </div>
        )}
        {children}
      </Container>
    </header>
  );
}
