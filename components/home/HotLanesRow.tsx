"use client";

import Link from "next/link";
import { FlapText } from "./HotLanesFlap";
import { StatusChip, statusLabel } from "./HotLanesStatusChip";
import type { LaneView } from "./HotLanesBoard";

export const rowCols = (rates: boolean) =>
  `grid-cols-[minmax(0,1.6fr)_1.25rem_minmax(0,1.6fr)_minmax(0,1fr)_3.5rem_minmax(0,0.9fr)${rates ? "_4rem" : ""}]`;

export function BackFace({ lane, onClose }: { lane: LaneView; onClose: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2 text-sm">
      <p className="font-mono text-xs uppercase tracking-wider text-amber">{lane.specLine}</p>
      <p className="min-w-0 flex-1 text-mute">Typical freight: {lane.typicalFreight}</p>
      <Link
        href={`/dispatch-fit?equipment=${lane.equipment}`}
        className="bg-amber px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-amber-soft"
      >
        Put this rig to work
      </Link>
      <button type="button" onClick={onClose} className="font-mono text-xs uppercase tracking-wider text-mute underline hover:text-paper">
        Back to lane
      </button>
    </div>
  );
}

export function LaneRow({
  lane, index, run, rates, open, onToggle,
}: {
  lane: LaneView; index: number; run: boolean; rates: boolean; open: boolean; onToggle: () => void;
}) {
  const d = index * 70;
  return (
    <div role="rowgroup" className="hairline-b">
      <div className="flip-row" data-flipped={open}>
        <div role="row" className={`flip-face relative grid items-center gap-x-3 px-4 py-3 ${rowCols(rates)}`} {...(open ? { inert: true } : {})}>
          <div role="cell"><FlapText text={lane.origin.toUpperCase()} run={run} delay={d} /></div>
          <div role="cell" aria-hidden className="text-center text-amber">→</div>
          <div role="cell"><FlapText text={lane.destination.toUpperCase()} run={run} delay={d + 40} /></div>
          <div role="cell"><FlapText text={lane.equipmentShort} run={run} delay={d + 80} /></div>
          <div role="cell"><FlapText text={lane.pickupDay} run={run} delay={d + 120} /></div>
          <div role="cell" className="flex flex-col items-start gap-1">
            <FlapText text={statusLabel[lane.status].toUpperCase()} run={run} delay={d + 160} amber={lane.status !== "booked"} />
            <span className="sr-only">Status</span>
          </div>
          {rates && (
            <div role="cell"><FlapText text={lane.ratePerMile ?? ""} run={run} delay={d + 200} amber /></div>
          )}
          <button
            type="button"
            aria-expanded={open}
            onClick={onToggle}
            className="absolute inset-0 cursor-pointer hover:bg-white/[0.03]"
          >
            <span className="sr-only">{`Details for ${lane.origin} to ${lane.destination}, ${lane.equipmentName}`}</span>
          </button>
        </div>
        <div role="row" className="flip-face flip-back flex items-center bg-amber/5" {...(open ? {} : { inert: true })}>
          <div role="cell" className="w-full"><BackFace lane={lane} onClose={onToggle} /></div>
        </div>
      </div>
    </div>
  );
}

export { StatusChip };
