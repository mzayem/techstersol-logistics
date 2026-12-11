import { cn } from "./cn";
import { Container } from "./Container";
import { MileLabel } from "./MileLabel";

export type Tone = "auto" | "soft" | "dark" | "navy" | "light";

const toneClass: Record<Tone, string> = {
  auto: "tone-auto bg-surface text-body",
  soft: "tone-soft bg-surface-2 text-body",
  dark: "tone-dark bg-charcoal text-paper",
  navy: "tone-dark bg-navy text-paper",
  light: "tone-light bg-paper text-ink",
};

/**
 * Page section. `label` is the numbered label ("01 / 09 · WHO WE ARE");
 * `mile` is the right-aligned mile marker ("MILE 014").
 */
export function Section({
  tone = "auto",
  id,
  label,
  mile,
  className,
  containerClassName,
  children,
  labelledBy,
}: {
  tone?: Tone;
  id?: string;
  label?: string;
  mile?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-20 [content-visibility:auto] [contain-intrinsic-size:auto_900px] sm:py-28", toneClass[tone], className)}
    >
      <Container className={containerClassName}>
        {(label || mile) && (
          <div className="mb-10 flex items-center justify-between gap-4 hairline-b pb-4">
            {label ? <MileLabel>{label}</MileLabel> : <span />}
            {mile && <MileLabel className="!text-mute">{mile}</MileLabel>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
