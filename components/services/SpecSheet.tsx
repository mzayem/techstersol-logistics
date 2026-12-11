import type { SpecRow } from "@/lib/equipment";

export function SpecSheet({ title, rows, disclaimer }: { title: string; rows: SpecRow[]; disclaimer: string }) {
  return (
    <div>
      <h3 className="font-display text-3xl uppercase">{title}</h3>
      <dl className="mt-6">
        {rows.map((r) => (
          <div key={r.label} className="hairline-b grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
            <dt className="mile-label !text-xs">{r.label}</dt>
            <dd>{r.detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm italic text-mute lt:text-ink-mute">{disclaimer}</p>
    </div>
  );
}
