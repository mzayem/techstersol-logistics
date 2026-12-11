"use client";

import { FlapText } from "./HotLanesFlap";
import { StatusChip } from "./HotLanesStatusChip";
import { BackFace } from "./HotLanesRow";
import type { LaneView } from "./HotLanesBoard";

export function LaneCard({
  lane, index, run, replay = 0, open, onToggle,
}: {
  lane: LaneView; index: number; run: boolean; replay?: number; open: boolean; onToggle: () => void;
}) {
  const d = replay ? 0 : index * 70;
  return (
    <li className="hairline bg-black/40">
      <div className="flip-row" data-flipped={open}>
        <div className="flip-face relative p-4" {...(open ? { inert: true } : {})}>
          <div className="flex flex-col gap-1.5">
            <FlapText replay={replay} text={lane.origin.toUpperCase()} run={run} delay={d} />
            <span aria-hidden className="text-amber">↓</span>
            <FlapText replay={replay} text={lane.destination.toUpperCase()} run={run} delay={d + 40} />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-mute">{lane.equipmentName} · Pickup {lane.pickupDay}</span>
            <StatusChip status={lane.status} />
          </div>
          <p className="mt-3 text-sm text-mute">{lane.note}</p>
          <button type="button" aria-expanded={open} onClick={onToggle} className="mt-3 min-h-11 font-mono text-xs uppercase tracking-wider text-amber underline">
            Lane details
            <span className="sr-only">{` for ${lane.origin} to ${lane.destination}`}</span>
          </button>
        </div>
        <div className="flip-face flip-back flex items-center bg-amber/5 py-3" {...(open ? {} : { inert: true })}>
          <BackFace lane={lane} onClose={onToggle} />
        </div>
      </div>
    </li>
  );
}
