import { cn } from "./cn";

export function Hairline({ className }: { className?: string }) {
  return <hr className={cn("hairline-t border-0", className)} />;
}
