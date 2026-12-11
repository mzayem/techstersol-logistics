import { cn } from "./cn";

/** Amber monospace small-caps label, e.g. "Mile 001", "Next exit". */
export function MileLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("mile-label", className)}>{children}</p>;
}
