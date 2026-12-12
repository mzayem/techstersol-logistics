"use client";

import { useRef, useState } from "react";
import { Button, cn } from "@/components/ui";
import { EquipmentArt } from "@/components/shared/EquipmentArt";
import type { Equipment } from "@/lib/equipment";

export type SpecTabItem = {
  slug: string; name: string; title: string; description: string;
  rows: { label: string; detail: string }[];
};

export function SpecTabs({ items }: { items: SpecTabItem[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = items[active];

  function onKey(e: React.KeyboardEvent, i: number) {
    let n = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % items.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = items.length - 1;
    else return;
    e.preventDefault();
    setActive(n);
    refs.current[n]?.focus();
  }

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Equipment types" className="-mx-5 flex overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-b border-paper/20 px-5 sm:mx-0 sm:px-0">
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
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "-mb-px min-h-12 shrink-0 border-b-2 px-4 font-display text-lg font-semibold uppercase tracking-wider transition-colors sm:px-5 sm:text-xl",
              i === active ? "border-amber text-accent-text" : "border-transparent text-paper/70 hover:text-paper",
            )}
          >
            {it.name}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="spec-panel" aria-labelledby={`spec-tab-${cur.slug}`} className="hairline mt-0 grid gap-8 p-6 sm:p-8 lg:grid-cols-[2fr_3fr]">
        <div>
          <div key={cur.slug} className="overflow-hidden border border-paper/15">
            <EquipmentArt slug={cur.slug as Equipment["slug"]} />
          </div>
          <h3 className="mt-5 font-display text-3xl uppercase">{cur.title}</h3>
          <p className="mt-2 text-mute">{cur.description}</p>
        </div>
        <div>
          <dl className="hairline-t">
            {cur.rows.map((r) => (
              <div key={r.label} className="hairline-b grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-wider text-mute">{r.label}</dt>
                <dd>{r.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Button href={`/dispatch-fit?equipment=${cur.slug}`}>Put this rig to work</Button>
            <Button prefetch href={`/services/${cur.slug}`} variant="link">{cur.name} details</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
