import { cn } from "@/components/ui";
import type { LaneStatus } from "@/lib/hot-lanes.seed";

const label: Record<LaneStatus, string> = { hot: "Hot", booking: "Booking", filling: "Filling", booked: "Booked" };

export function StatusChip({ status, className }: { status: LaneStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-xs uppercase tracking-wider",
        status === "hot" && "border-amber bg-amber/10 text-amber",
        status === "booking" && "border-amber/60 text-amber-soft",
        status === "filling" && "border-amber/60 text-amber-soft",
        status === "booked" && "border-green bg-green/15 text-paper",
        className,
      )}
    >
      {status === "hot" && <span aria-hidden className="size-2 animate-pulse rounded-full bg-amber motion-reduce:animate-none" />}
      {(status === "filling" || status === "booking") && <span aria-hidden className="size-2 rounded-full border border-amber-soft" />}
      {status === "booked" && <span aria-hidden>✓</span>}
      {label[status]}
    </span>
  );
}

export const statusLabel = label;
