"use client";

import { DriverAvatar } from "./DriverAvatar";
import { Logo } from "@/components/brand/Logo";
import { regions, anywhereRegion } from "@/lib/regions";
import { stateName, type FitFormValues } from "@/lib/schemas/dispatch-fit";
import { US_DOTS, US_MAP_H, US_MAP_W, US_STATE_XY } from "@/lib/us-dot-map";

export const EMPTY = "—";

export type SummaryRow = { key: string; label: string; value: string; step: number };

/** Rows shared by the live side panel and the review step. */
export function summaryRows(v: Partial<FitFormValues>): SummaryRow[] {
  const join = (a?: readonly string[]) => (a && a.length ? a.join(", ") : EMPTY);
  const operation = v.operation
    ? v.operation === "Fleet" && v.truckCount
      ? `Fleet · ${v.truckCount} trucks`
      : v.operation
    : EMPTY;
  const base = [v.homeCity?.trim(), v.homeState ? stateName(v.homeState) : ""].filter(Boolean).join(", ");
  const contact = [v.name?.trim(), v.phone?.trim()].filter(Boolean).join(" · ");
  return [
    { key: "equipment", label: "Equipment", value: join(v.equipment), step: 1 },
    { key: "operation", label: "Operation", value: operation, step: 2 },
    { key: "base", label: "Home base", value: base || EMPTY, step: 3 },
    { key: "lanes", label: "Lanes", value: join(v.regions), step: 4 },
    { key: "homeTime", label: "Home time", value: v.homeTime || EMPTY, step: 5 },
    { key: "contact", label: "Contact", value: contact || EMPTY, step: 6 },
  ];
}

/* ------------------------------- dot map -------------------------------- */

const arcPath = (a: readonly [number, number], b: readonly [number, number]) => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const cy = my - Math.max(14, d * 0.28);
  return { d: `M${a[0]} ${a[1]} Q${mx} ${cy} ${b[0]} ${b[1]}`, cx: mx, cy };
};
const onArc = (a: readonly [number, number], c: { cx: number; cy: number }, b: readonly [number, number], t: number) => ({
  x: (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c.cx + t ** 2 * b[0],
  y: (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c.cy + t ** 2 * b[1],
});

export function DispatchMap({ values: v }: { values: Partial<FitFormValues> }) {
  const picked = v.regions ?? [];
  const anywhere = picked.includes(anywhereRegion.name);
  const lit = anywhere ? regions : regions.filter((r) => picked.includes(r.name));
  const count = lit.length;
  const base = v.homeState ? US_STATE_XY[v.homeState] : undefined;
  const baseName = v.homeState ? stateName(v.homeState) : "";
  const caption = `BASE · ${baseName ? baseName.toUpperCase() : "—"}  ·  ${count} ${count === 1 ? "REGION" : "REGIONS"}`;
  const label = `Lane map. ${baseName ? `Base ${baseName}.` : "No base chosen."} ${count} ${count === 1 ? "region" : "regions"} selected.`;
  let dotPath = "";
  for (let i = 0; i < US_DOTS.length; i += 2) dotPath += `M${US_DOTS[i]} ${US_DOTS[i + 1]}h0`;
  const dots = <path d={dotPath} strokeWidth={3} strokeLinecap="round" fill="none" />;

  return (
    <div className="fit-map">
      <svg viewBox={`0 0 ${US_MAP_W} ${US_MAP_H}`} role="img" aria-label={label} className="block h-auto w-full">
        <defs>
          <radialGradient id="fit-glow">
            <stop offset="0" stopColor="#F5A524" stopOpacity="0.85" />
            <stop offset="1" stopColor="#F5A524" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="fit-map-dots">{dots}</g>
        {lit.map((r) => (
          <g key={r.id} className="fit-pop">
            <circle cx={r.map[0]} cy={r.map[1]} r={30} fill="url(#fit-glow)" opacity={0.55} />
            {r.hubMap.map((h) => (
              <circle key={h.name} cx={h.xy[0]} cy={h.xy[1]} r={2.4} fill="#F5A524" />
            ))}
            <circle cx={r.map[0]} cy={r.map[1]} r={5} fill="#F5A524" stroke="#FFC766" strokeWidth={1.5} />
          </g>
        ))}
        {base &&
          lit.map((r, i) => {
            const c = arcPath(base, r.map);
            return (
              <g key={`${v.homeState}-${r.id}`}>
                <path d={c.d} pathLength={1} className="fit-arc" fill="none" stroke="#F5A524" strokeWidth={1.8} strokeLinecap="round" />
                {[0.25, 0.5, 0.75].map((t, k) => {
                  const p = onArc(base, c, r.map, t);
                  return <circle key={t} cx={p.x} cy={p.y} r={1.9} fill="#fff" className="fit-arc-dot" style={{ animationDelay: `${0.5 + k * 0.15 + i * 0.05}s` }} />;
                })}
              </g>
            );
          })}
        {base && (
          <g>
            <circle cx={base[0]} cy={base[1]} r={7} fill="none" stroke="#F5A524" strokeWidth={1.5} className="fit-pulse" />
            <circle cx={base[0]} cy={base[1]} r={4} fill="#F4F2EE" stroke="#F5A524" strokeWidth={2} />
          </g>
        )}
      </svg>
      <div className="fit-map-cap">
        <span className="whitespace-pre">{caption}</span>
      </div>
    </div>
  );
}

/* -------------------------------- barcode ------------------------------- */

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function Barcode({ seed }: { seed: string }) {
  let s = hash(seed || "TECHSTERSOL LOGISTICS") || 1;
  const rand = () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s;
  };
  const bars: React.ReactNode[] = [];
  let x = 0;
  for (let i = 0; i < 46; i++) {
    const w = 1 + (rand() % 3);
    bars.push(<rect key={i} x={x} y={0} width={w} height={40} />);
    x += w + 1 + (rand() % 2);
  }
  return (
    <svg aria-hidden viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className="h-10 w-full" fill="currentColor">
      {bars}
    </svg>
  );
}

/* --------------------------------- ticket ------------------------------- */

export function DispatchTicket({
  values,
  step,
  rows: rowsIn,
  headerRight,
}: {
  values: Partial<FitFormValues>;
  step?: number;
  rows?: SummaryRow[];
  headerRight?: string;
}) {
  const rows = rowsIn ?? summaryRows(values);
  // On the last step (review) or once sent, optional fields the visitor left empty are hidden.
  const final = headerRight !== undefined || (step ?? 1) >= 7;
  const byKey = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  const name = values.name?.trim() ?? "";
  const company = values.company?.trim() ?? "";
  const seed = [company, name].filter(Boolean).join(" ");
  const id = `TSL-${(hash(seed || "profile") % 100000).toString().padStart(5, "0")}`;
  const eq = values.equipment ?? [];
  const details = [
    ["Operation", byKey.operation],
    ["Home base", byKey.base],
    ["Home time", byKey.homeTime],
    ["Authority", values.authorityStatus || EMPTY],
  ].filter(([k, v]) => !(final && k === "Authority" && (!v || v === EMPTY))) as [string, string][];
  return (
    <div className="fit-ticket !p-0">
      <div className="flex items-center justify-between gap-2 bg-navy px-4 py-3.5 text-paper sm:px-5">
        <Logo variant="full" tone="color-ondark" className="h-6 w-auto" />
        <span className="whitespace-nowrap font-mono text-[0.7rem] uppercase text-amber sm:text-xs sm:tracking-[0.2em]">
          {headerRight ?? `Step ${String(step ?? 1).padStart(2, "0")} / 07`}
        </span>
      </div>
      <div className="h-1 bg-gradient-to-r from-amber via-amber/60 to-transparent" aria-hidden />

      <div className="px-5 pb-1 pt-5">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink-mute">Carrier profile</p>
        <div className="mt-3 flex items-center gap-4">
          <DriverAvatar className="size-14 shrink-0 rounded-full ring-2 ring-amber/70 ring-offset-2 ring-offset-paper" />
          <div className="min-w-0">
            <p key={name} className={`truncate font-display text-2xl uppercase leading-none ${name ? "fit-fill text-ink" : "text-ink-mute"}`}>
              {name || "Your name"}
            </p>
            {(company || !final) && <p className="mt-1.5 truncate text-sm text-ink-mute">{company || "Your company"}</p>}
          </div>
        </div>

        <div className="mt-4">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-mute">Equipment</p>
          <ul className="mt-2 flex min-h-7 flex-wrap gap-1.5">
            {eq.length ? (
              eq.map((e) => (
                <li key={e} className="fit-fill bg-navy px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-paper">
                  {e}
                </li>
              ))
            ) : (
              <li className="border border-dashed border-ink/25 px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-ink-mute">Pick your rig</li>
            )}
          </ul>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-dashed border-ink/25 pt-4">
          {details.map(([k, v]) => (
            <div key={k} className="min-w-0">
              <dt className="font-mono text-xs uppercase tracking-wider text-ink-mute">{k}</dt>
              <dd key={v} className={`mt-0.5 break-words text-sm ${v && v !== EMPTY ? "fit-fill font-semibold text-ink" : "text-ink-mute"}`}>{v || EMPTY}</dd>
            </div>
          ))}
        </dl>
        <dl className="mt-3 min-w-0">
          <dt className="font-mono text-xs uppercase tracking-wider text-ink-mute">Lanes</dt>
          <dd key={byKey.lanes} className={`mt-0.5 text-sm ${byKey.lanes !== EMPTY ? "fit-fill font-semibold text-ink" : "text-ink-mute"}`}>{byKey.lanes}</dd>
        </dl>
      </div>

      <div className="fit-stub mx-5 mb-4" aria-hidden>
        <Barcode seed={seed} />
        <div className="mt-2 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
          <span>{id}</span>
          <span>Techstersol Logistics</span>
        </div>
      </div>
    </div>
  );
}

/** Live "Dispatch profile" side panel: dot map above a ticket that fills as the visitor answers. */
export function ProfileCard({ values, step }: { values: Partial<FitFormValues>; step: number }) {
  return (
    <aside aria-label="Dispatch profile" className="space-y-4">
      <DispatchMap values={values} />
      <DispatchTicket values={values} step={step} />
    </aside>
  );
}
