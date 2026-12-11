import { contactLines, type Settings } from "@/lib/settings";
import { languageLine } from "./languageLine";

/** "Reach the dispatch desk" block. Empty settings rows are hidden by contactLines. */
export function ReachDesk({ settings }: { settings: Settings }) {
  const rows = contactLines(settings);
  return (
    <div>
      <h2 className="font-display text-3xl uppercase sm:text-4xl">Reach the dispatch desk</h2>
      <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-wrap gap-x-6 gap-y-1 py-4">
            <dt className="w-24 shrink-0 font-mono text-sm uppercase tracking-wider text-accent-text">
              {r.label === "Hours" ? "Desk hours" : r.label}
            </dt>
            <dd>
              {r.href ? (
                <a href={r.href} className="hover:text-accent-text">{r.value}</a>
              ) : (
                r.value
              )}
            </dd>
          </div>
        ))}
        <div className="flex flex-wrap gap-x-6 gap-y-1 py-4">
          <dt className="w-24 shrink-0 font-mono text-sm uppercase tracking-wider text-accent-text">Languages</dt>
          <dd>{languageLine}</dd>
        </div>
      </dl>
    </div>
  );
}
