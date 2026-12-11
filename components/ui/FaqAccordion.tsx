import { cn } from "./cn";

export type FaqItem = { id: string; question: string; answer: string };

/**
 * Accessible accordion on native <details>. Pass answers already resolved
 * with resolveFeeText(). No JS, no animation library.
 */
export function FaqAccordion({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <div className={cn("hairline-t", className)}>
      {items.map((f) => (
        <details key={f.id} className="group hairline-b">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
            <span>{f.question}</span>
            <span aria-hidden className="relative size-4 shrink-0 text-amber lt:text-amber-ink">
              <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current" />
              <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-mute lt:text-ink-mute">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
