import { cn } from "./cn";

export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-paper/20 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-paper lt:border-ink/25 lt:text-ink",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 bg-amber lt:bg-amber-ink" />
      {children}
    </span>
  );
}
