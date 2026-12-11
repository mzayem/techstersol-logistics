"use client";

import { useEffect, useState } from "react";

const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TICK = 70;

/** Cycles each character through a few random glyphs, then settles. One timer chain per string. */
export function useFlapText(text: string, run: boolean, delay: number, replay = 0) {
  const [chars, setChars] = useState<string[]>(() => text.split(""));
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const final = text.split("");
    const cycles = 3;
    let step = 0;
    let t: ReturnType<typeof setTimeout>;
    const frame = () => {
      step++;
      setChars(
        final.map((c, i) => {
          if (c === " " || c === ",") return c;
          // each char settles a little later than the previous one
          const settleAt = cycles + Math.floor(i / 5);
          return step >= settleAt ? c : POOL[Math.floor(Math.random() * POOL.length)];
        }),
      );
      setTick(step);
      if (step < cycles + Math.floor(final.length / 5)) t = setTimeout(frame, TICK);
    };
    t = setTimeout(frame, delay);
    return () => clearTimeout(t);
  }, [text, run, delay, replay]);

  return { chars, tick };
}

export function FlapText({
  text,
  run,
  delay = 0,
  amber = false,
  slots = 0,
  replay = 0,
}: {
  text: string;
  run: boolean;
  delay?: number;
  amber?: boolean;
  /** Fixed number of tiles; unused ones render as blank dim tiles, like a real board. */
  slots?: number;
  /** Bump to re-run the flap animation. */
  replay?: number;
}) {
  const { chars, tick } = useFlapText(text, run, delay, replay);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex flex-nowrap gap-[2px]">
        {Array.from({ length: Math.max(slots, chars.length) }, (_, i) => {
          const c = chars[i];
          return !c || c === " " ? (
            <span key={i} className="flap-tile" />
          ) : (
            <span key={i} className={`flap-tile ${amber ? "text-amber" : "text-paper"}`}>
              <span key={`${c}${tick}`} className={tick ? "flap-in" : undefined}>{c}</span>
            </span>
          );
        })}
      </span>
    </>
  );
}

export const flapStyles = `
.flap-board{container-type:inline-size;--tw:clamp(.7rem,5.2cqw,1.05rem);--tw-font:calc(var(--tw)*.95)}
@container (min-width:64rem){.flap-board .flap-grid{--tw:min(1.15rem,calc((100cqw - 7.6rem)/53 - 2px));grid-template-columns:repeat(1,calc((var(--tw) + 2px)*13)) 1rem calc((var(--tw) + 2px)*14) calc((var(--tw) + 2px)*10) calc((var(--tw) + 2px)*6) calc((var(--tw) + 2px)*3) calc((var(--tw) + 2px)*7)}}
.flap-tile{display:flex;align-items:center;justify-content:center;width:var(--tw);height:calc(var(--tw)*1.65);font:700 var(--tw-font)/1 var(--font-mono);background:linear-gradient(to bottom,#161b22 calc(50% - .5px),#05070a calc(50% - .5px),#05070a calc(50% + .5px),#10151b calc(50% + .5px));border-radius:2px;box-shadow:inset 0 0 0 1px rgb(255 255 255/.05)}
.flap-in{display:block;transform-origin:50% 50%;animation:flap-in .07s ease-out}
@keyframes flap-in{from{transform:rotateX(-80deg);opacity:.4}to{transform:rotateX(0);opacity:1}}
.flip-row{display:grid;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.22,.61,.36,1);transform:perspective(900px) rotateX(0)}
.flip-row[data-flipped=true]{transform:perspective(900px) rotateX(180deg)}
.flip-face{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.flip-back{transform:rotateX(180deg)}
@media (prefers-reduced-motion:reduce){.flip-row{transition:none}.flap-in{animation:none}}
`;
