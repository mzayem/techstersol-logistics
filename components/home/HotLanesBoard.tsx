"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flapStyles } from "./HotLanesFlap";
import { LaneRow, rowCols } from "./HotLanesRow";
import { LaneCard } from "./HotLanesCard";
import type { HotLane } from "@/lib/hot-lanes.seed";

export type LaneView = HotLane & {
  equipmentName: string;
  equipmentShort: string;
  specLine: string;
  typicalFreight: string;
};

export function HotLanesBoard({ lanes, rates, updatedLabel, updatedIso }: {
  lanes: LaneView[]; rates: boolean; updatedLabel: string; updatedIso: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [showAll, setShowAll] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // After the first run, re-flap a random lane every 10-30 seconds.
  useEffect(() => {
    if (!run) return;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      t = setTimeout(() => {
        const id = lanes[Math.floor(Math.random() * lanes.length)].id;
        setPlays((p) => ({ ...p, [id]: (p[id] ?? 0) + 1 }));
        next();
      }, 10000 + Math.random() * 20000);
    };
    next();
    return () => clearTimeout(t);
  }, [run, lanes]);

  const toggle = (id: string) => setOpenId((c) => (c === id ? null : id));
  const heads = ["From", "", "To", "Equipment", "Rate / mi", "Day", "Status"];

  return (
    <div ref={ref} className="flap-board mt-12">
      <style>{flapStyles}</style>
      <div className="mb-3 flex justify-end">
        <time dateTime={updatedIso} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-wider text-mute">
          <span aria-hidden className="size-2 rounded-full bg-green" />
          {updatedLabel}
        </time>
      </div>

      <div role="table" aria-label="Example hot lanes this week" className="hairline hidden overflow-hidden bg-[#06080b] lg:block">
        <div role="rowgroup" className="hairline-b">
          <div role="row" className={`grid gap-x-3 px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-mute ${rowCols()}`}>
            {heads.map((h, i) => (
              h ? <div key={h} role="columnheader">{h}</div> : <div key={i} role="columnheader"><span className="sr-only">to</span></div>
            ))}
                      </div>
        </div>
        {lanes.map((l, i) => (
          <LaneRow key={l.id} replay={plays[l.id]} lane={l} index={i} run={run} rates={rates} open={openId === l.id} onToggle={() => toggle(l.id)} />
        ))}
        <div className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-xs uppercase tracking-wider text-mute">
          <p>Sample rates. Tap any lane to flip it. Ask the desk for today’s numbers.</p>
          <Link href="/dispatch-fit" className="shrink-0 hover:text-amber">Claim a lane →</Link>
        </div>
      </div>

      <ul className="grid gap-3 lg:hidden">
        {(showAll ? lanes : lanes.slice(0, 3)).map((l, i) => (
          <LaneCard key={l.id} replay={plays[l.id]} lane={l} index={i} run={run} open={openId === l.id} onToggle={() => toggle(l.id)} />
        ))}
      </ul>
      {lanes.length > 3 && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center border border-paper/25 font-mono text-xs uppercase tracking-wider text-paper hover:border-amber hover:text-amber lg:hidden"
        >
          {showAll ? "Show fewer lanes" : `See all ${lanes.length} lanes`}
        </button>
      )}
    </div>
  );
}
