import { cn } from "./cn";
import { MileLabel } from "./MileLabel";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  as: Tag = "h2",
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <MileLabel className="mb-4">{eyebrow}</MileLabel>}
      <Tag id={id} className="font-display text-4xl uppercase sm:text-5xl lg:text-6xl">
        {title}
      </Tag>
      {intro && <p className="mt-5 text-lg text-mute lt:text-ink-mute">{intro}</p>}
    </div>
  );
}
