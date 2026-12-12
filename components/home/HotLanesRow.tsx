"use client";

import Link from "next/link";
import { FlapText } from "./HotLanesFlap";
import { StatusChip, statusLabel } from "./HotLanesStatusChip";
import type { LaneView } from "./HotLanesBoard";

export const rowCols = () =>
  "flap-grid ";

export function BackFace({ lane, onClose }: { lane: LaneView; onClose: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2 text-sm">
      <p className="font-mono text-xs uppercase tracking-wider text-amber">{lane.specLine}</p>
      <p className="min-w-[14rem] flex-1 text-mute">Typical freight: {lane.typicalFreight}</p>
      <Link
        href={`/dispatch-fit?equipment=${lane.equipment}`}
        className="inline-flex min-h-11 items-center bg-amber px-4 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-amber-soft"
      >
        Put this rig to work
      </Link>
      <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-wider text-mute underline hover:text-paper">
        Back to lane
      </button>
    </div>
  );
}

export function LaneRow({
  lane, index, run, replay = 0, rates, open, onToggle,
}: {
  lane: LaneView; index: number; run: boolean; replay?: number; rates: boolean; open: boolean; onToggle: () => void;
}) {
  const d = replay ? 0 : index * 70;
  return (
    <div role="rowgroup" className="hairline-b">
      <div className="flip-row" data-flipped={open}>
        <div role="row" className={`flip-face relative grid items-center gap-x-3 px-4 py-2.5 ${rowCols()}`} {...(open ? { inert: true } : {})}>
          <div role="cell"><FlapText replay={replay} text={lane.origin.replace(",", "").toUpperCase()} run={run} delay={d} slots={13} /></div>
          <div role="cell" aria-hidden className="text-center text-amber">→</div>
          <div role="cell"><FlapText replay={replay} text={lane.destination.replace(",", "").toUpperCase()} run={run} delay={d + 40} slots={14} /></div>
          <div role="cell"><FlapText replay={replay} text={lane.equipmentShort} run={run} delay={d + 80} slots={10} /></div>
          <div role="cell"><FlapText replay={replay} text={lane.ratePerMile ?? ""} run={run} delay={d + 120} amber slots={6} /></div>
          <div role="cell"><FlapText replay={replay} text={lane.pickupDay} run={run} delay={d + 160} slots={3} /></div>
          <div role="cell">
            <FlapText replay={replay} text={statusLabel[lane.status].toUpperCase()} run={run} delay={d + 200} amber={lane.status !== "booked"} slots={7} />
          </div>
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
