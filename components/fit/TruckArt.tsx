"use client";

import { useState } from "react";
import { EquipmentArt } from "@/components/shared/EquipmentArt";
import type { Equipment } from "@/lib/equipment";

type Phase = "idle" | "in" | "out";

/** Blueprint truck that drives in when its card is ticked and out to the right when cleared. */
export function TruckArt({ slug, checked }: { slug: Equipment["slug"]; checked: boolean }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [run, setRun] = useState(0);
  const [prev, setPrev] = useState(checked);
  if (prev !== checked) {
    setPrev(checked);
    setPhase(checked ? "in" : "out");
    if (checked) setRun((n) => n + 1);
  }
  return (
    <span key={run} className={`fit-art fit-art-${phase} block w-full`}>
      <EquipmentArt slug={slug} caption="" tight />
    </span>
  );
}

const CSS = `
.fit-art .eq-speed{stroke-width:2}
.fit-art .eq-w,.fit-art .eq-puff circle{transform-box:fill-box;transform-origin:center}
.fit-art .eq-puff circle{opacity:0}
.fit-art-in .eq-art .eq-g{animation:fit-drive-in .95s cubic-bezier(.16,1,.3,1) both}
.fit-art-in .eq-w{animation:fit-spin .95s cubic-bezier(.16,1,.3,1) both}
.fit-art-in .eq-speed{animation:fit-speed .95s ease-out both}
.fit-art-in .eq-puff circle{animation:fit-puff 1.1s ease-out .2s both}
.fit-art-out .eq-art .eq-g{animation:fit-drive-out 1.1s ease-in-out both}
.fit-art-out .eq-w{animation:fit-spin 1.1s ease-in-out both}
.fit-art-out .eq-speed{animation:fit-speed 1.1s ease-in-out both}
.fit-art-out .eq-puff circle{animation:fit-puff .9s ease-out both}
@keyframes fit-drive-in{from{transform:translateX(-340px)}to{transform:translateX(0)}}
@keyframes fit-drive-out{0%{transform:translateX(0);opacity:1}42%{transform:translateX(340px);opacity:0}43%{transform:translateX(-120px);opacity:0}100%{transform:translateX(0);opacity:1}}
@keyframes fit-spin{from{transform:rotate(0)}to{transform:rotate(900deg)}}
@keyframes fit-speed{0%{opacity:0}30%{opacity:.8}100%{opacity:0}}
@keyframes fit-puff{0%{opacity:.8;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(-26px,-30px) scale(2)}}
@media (prefers-reduced-motion:reduce){.fit-art .eq-g,.fit-art .eq-w,.fit-art .eq-speed,.fit-art .eq-puff circle{animation:none!important}}
`;

export function TruckArtStyles() {
  return <style>{CSS}</style>;
}
