"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Button, cn } from "@/components/ui";
import { EquipmentArt } from "@/components/shared/EquipmentArt";
import type { Equipment } from "@/lib/equipment";

type Item = Pick<
  Equipment,
  "slug" | "name" | "specLine" | "tagline" | "payload" | "capacity" | "typicalFreight" | "corridors" | "insurance"
>;

export function SpecTabs({ items, disclaimer }: { items: Item[]; disclaimer: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const e = items[active];

  function onKey(ev: React.KeyboardEvent, i: number) {
    let n = i;
    if (ev.key === "ArrowRight" || ev.key === "ArrowDown") n = (i + 1) % items.length;
    else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") n = (i - 1 + items.length) % items.length;
    else if (ev.key === "Home") n = 0;
    else if (ev.key === "End") n = items.length - 1;
    else return;
    ev.preventDefault();
    setActive(n);
    refs.current[n]?.focus();
  }
  const rows: [string, string][] = [
    ["Payload", e.payload],
    ["Capacity", e.capacity],
    ["Typical freight", e.typicalFreight],
    ["Common corridors", e.corridors],
    ["Insurance", e.insurance],
  ];
  return (
    <div>
      <div role="tablist" aria-label="Equipment types" className="flex overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-b border-paper/20">
        {items.map((it, i) => (
          <button
            key={it.slug}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`spec-tab-${it.slug}`}
            aria-selected={i === active}
            aria-controls="spec-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(ev) => onKey(ev, i)}
            className={cn(
              "-mb-px min-h-12 shrink-0 border-b-2 px-4 font-display text-lg font-semibold uppercase tracking-wider transition-colors sm:px-5 sm:text-xl",
              i === active ? "border-amber text-accent-text" : "border-transparent text-paper/70 hover:text-paper",
            )}
          >
            {it.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="spec-panel" aria-labelledby={`spec-tab-${e.slug}`} className="mt-8">
        <div key={e.slug} className="mb-8 max-w-3xl overflow-hidden border border-paper/15">
          <EquipmentArt slug={e.slug} />
        </div>
        <h3 className="font-display text-3xl uppercase">{e.name}</h3>
        <p className="mt-1 text-mute">{e.specLine}. {e.tagline}</p>
        <dl className="mt-6">
          {rows.map(([k, v]) => (
            <div key={k} className="hairline-b grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt className="mile-label !text-xs">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm italic text-mute">{disclaimer}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={`/dispatch-fit?equipment=${e.slug}`}>Put this rig to work</Button>
          <Link prefetch href={`/services/${e.slug}`} className="text-accent-text underline-offset-4 hover:underline">
            {e.name} details
          </Link>
        </div>
      </div>
    </div>
  );
}
