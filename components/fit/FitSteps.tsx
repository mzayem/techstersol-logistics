import { fitSteps } from "./steps";

export function FitSteps() {
  return (
    <ol className="hairline-t">
      {fitSteps.map((s) => (
        <li key={s.n} className="hairline-b flex gap-6 py-5">
          <span className="w-16 shrink-0 font-mono text-sm uppercase tracking-wider text-amber lt:text-amber-ink">{s.n} / 07</span>
          <div>
            <h3 className="font-display text-xl uppercase">{s.name}</h3>
            <p className="mt-1 text-mute">{s.note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
