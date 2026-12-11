"use client";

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

  const toggle = (id: string) => setOpenId((c) => (c === id ? null : id));
  const heads = ["From", "", "To", "Equipment", "Day", "Status"];

  return (
    <div ref={ref} className="flap-board mt-12">
      <style>{flapStyles}</style>
      <div className="mb-3 flex justify-end">
        <time dateTime={updatedIso} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-wider text-mute">
          <span aria-hidden className="size-2 rounded-full bg-green" />
          {updatedLabel}
        </time>
      </div>

      <div role="table" aria-label="Example hot lanes this week" className="hairline hidden overflow-hidden bg-[#06080b] md:block">
        <div role="rowgroup" className="hairline-b">
          <div role="row" className={`grid gap-x-3 px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mute ${rowCols(rates)}`}>
            {heads.map((h, i) => (
              h ? <div key={h} role="columnheader">{h}</div> : <div key={i} role="columnheader"><span className="sr-only">to</span></div>
            ))}
            {rates && <div role="columnheader">Rate / mi</div>}
          </div>
        </div>
        {lanes.map((l, i) => (
          <LaneRow key={l.id} lane={l} index={i} run={run} rates={rates} open={openId === l.id} onToggle={() => toggle(l.id)} />
        ))}
      </div>

      <ul className="grid gap-3 md:hidden">
        {lanes.map((l, i) => (
          <LaneCard key={l.id} lane={l} index={i} run={run} open={openId === l.id} onToggle={() => toggle(l.id)} />
        ))}
      </ul>
    </div>
  );
}
