"use client";
import { useEffect, useRef } from "react";
import { clamp01, smooth, type Progress } from "./timeline";

export const STEPS = [
  { n: "01", title: "We find the load" },
  { n: "02", title: "We negotiate. You decide." },
  { n: "03", title: "You roll. We handle the paperwork." },
] as const;

const CALL = [
  { who: "Broker", text: "Chicago to Atlanta, dry van, 42,000 lbs. Can you cover it at $2,100?" },
  { who: "Dispatch", text: "Driver is open. We need $2,450 with detention terms in writing." },
  { who: "Broker", text: "I can stretch to $2,350." },
  { who: "Dispatch", text: "Send the rate con at $2,400. The owner-operator approves before it books." },
];
const TOTAL = CALL.reduce((n, l) => n + l.text.length, 0);

function Hud({ status }: { status?: boolean }) {
  return (
    <div className="w-max bg-charcoal/75 px-3 py-2 font-mono text-xs uppercase leading-6 tracking-widest text-paper/90 sm:text-sm">
      {status ? (
        <>
          <p className="text-amber">Load status: in transit</p>
          <p>Lane: Chicago to Atlanta (example)</p>
        </>
      ) : (
        <>
          <p className="text-amber">Load 1 of 4</p>
          <p>42,000 lbs</p>
          <p>Equipment: dry van</p>
        </>
      )}
    </div>
  );
}

/** Static three-step caption row (fallback modes). */
export function StaticCaptions() {
  return (
    <>
      <ol className="absolute inset-x-0 bottom-0 grid gap-3 bg-gradient-to-t from-charcoal via-charcoal/85 to-transparent p-5 pt-16 sm:grid-cols-3 sm:gap-6 sm:p-8 sm:pt-20">
        {STEPS.map((s) => (
          <li key={s.n} className="border-t border-paper/20 pt-3">
            <span className="font-mono text-xs tracking-widest text-amber">{s.n} —</span>
            <p className="mt-1 font-display text-xl uppercase leading-tight text-paper sm:text-2xl">{s.title}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Scroll-reactive HUD / captions / glass dispatch panel. DOM-driven, no re-renders. */
export function ScrollOverlays({ progress, active }: { progress: Progress; active: boolean }) {
  const hudA = useRef<HTMLDivElement>(null);
  const hudC = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const caps = useRef<(HTMLDivElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const lines = useRef<(HTMLSpanElement | null)[]>([]);
  const timer = useRef<HTMLSpanElement>(null);
  const notif = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // Stop redrawing once the hero is off screen.
    if (!active) return;
    let raf = 0;
    const fade = (el: HTMLElement | null, o: number, y = 0) => {
      if (!el) return;
      el.style.opacity = String(o);
      el.style.transform = `translateY(${(1 - o) * y}px)`;
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
    };
    const win = (p: number, a: number, b: number, c: number, d: number) => smooth(a, b, p) * (1 - smooth(c, d, p));
    const tick = (t: number) => {
      const p = progress.current;
      fade(hudA.current, smooth(0.03, 0.07, p) * (1 - smooth(0.28, 0.34, p)), 8);
      fade(hudC.current, smooth(0.68, 0.74, p), 8);
      if (bar.current) bar.current.style.transform = `scaleX(${smooth(0.02, 0.3, p)})`;
      fade(caps.current[0], win(p, 0, 0.04, 0.28, 0.33), 24);
      fade(caps.current[1], win(p, 0.35, 0.4, 0.57, 0.62), 24);
      fade(caps.current[2], win(p, 0.66, 0.72, 0.95, 1.01), 24);
      fade(cue.current, 1 - smooth(0.01, 0.06, p));
      const pv = win(p, 0.34, 0.4, 0.57, 0.62);
      fade(panel.current, pv, 30);
      // typed conversation
      const typed = Math.floor(clamp01((p - 0.38) / 0.17) * TOTAL);
      let used = 0;
      CALL.forEach((l, i) => {
        const el = lines.current[i];
        if (!el) return;
        const n = Math.max(0, Math.min(l.text.length, typed - used));
        used += l.text.length;
        el.textContent = l.text.slice(0, n);
        const row = el.parentElement;
        if (row) row.style.opacity = n > 0 ? "1" : "0";
      });
      if (timer.current) {
        const s = Math.floor(clamp01((p - 0.35) / 0.22) * 134);
        timer.current.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      }
      fade(notif.current, smooth(0.54, 0.575, p), 10);
      const live = pv > 0.05 && p < 0.55 ? 1 : 0.15;
      bars.current.forEach((b, i) => {
        if (b) b.style.transform = `scaleY(${0.15 + live * (0.5 + 0.5 * Math.sin(t * 0.008 + i * 1.3) * Math.sin(t * 0.003 + i * 0.7)) * 0.85})`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, active]);

  return (
    <>
      <div className="absolute left-0 top-0 p-5 sm:p-8">
        <div ref={hudA} style={{ opacity: 0, visibility: "hidden" }}>
          <Hud />
          <span className="mt-3 block h-px w-40 bg-paper/20"><span ref={bar} className="block h-px origin-left scale-x-0 bg-amber" /></span>
        </div>
        <div ref={hudC} className="absolute w-max whitespace-nowrap left-5 top-5 sm:left-8 sm:top-8" style={{ opacity: 0, visibility: "hidden" }}><Hud status /></div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-charcoal/90 to-transparent md:h-1/2" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
        <div className="relative h-24 sm:h-36">
          {STEPS.map((s, i) => (
            <div key={s.n} ref={(el) => { caps.current[i] = el; }} className="absolute inset-x-0 bottom-0" style={{ opacity: i ? 0 : 1, visibility: i ? "hidden" : "visible" }}>
              <p className="font-mono text-sm tracking-widest text-amber">{s.n} —</p>
              <p className="mt-1 max-w-3xl font-display text-3xl uppercase leading-[0.95] text-paper sm:text-6xl lg:text-7xl">{s.title}</p>
            </div>
          ))}
        </div>
      </div>

      <div ref={cue} className="absolute bottom-6 right-6 hidden font-mono text-xs uppercase tracking-widest text-paper/60 sm:block">Scroll to load ↓</div>

      <div ref={panel} className="absolute inset-x-3 top-3 border border-paper/20 bg-charcoal/90 p-4 md:inset-x-auto md:right-10 md:top-1/2 md:w-[min(380px,40vw)] md:-translate-y-1/2 md:p-5" style={{ opacity: 0, visibility: "hidden" }}>
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
          <span className="flex items-center gap-2 text-paper"><span className="size-2 animate-pulse rounded-full bg-amber" />Live call</span>
          <span ref={timer} className="text-paper/70">00:00</span>
        </div>
        <div className="mt-4 hidden h-10 items-center gap-[3px] md:flex" aria-hidden>
          {Array.from({ length: 36 }).map((_, i) => (
            <span key={i} ref={(el) => { bars.current[i] = el; }} className="h-full w-[3px] origin-center bg-amber/80" style={{ transform: "scaleY(.15)" }} />
          ))}
        </div>
        <div className="mt-3 space-y-2 text-sm leading-snug md:mt-4 md:space-y-3" aria-hidden>
          {CALL.map((l, i) => (
            <p key={i} className="opacity-0">
              <span className="font-mono text-xs uppercase tracking-widest text-amber">{l.who}</span><br />
              <span ref={(el) => { lines.current[i] = el; }} className="text-paper" />
            </p>
          ))}
        </div>
        <ul className="sr-only">{CALL.map((l, i) => (<li key={i}>{l.who}: {l.text}</li>))}</ul>
        <div ref={notif} className="mt-4 border border-green/60 bg-green/15 px-3 py-2 font-mono text-xs uppercase tracking-widest text-paper" style={{ opacity: 0, visibility: "hidden" }}>
          Rate confirmation received - awaiting your approval
        </div>
        <p className="mt-4 border-t border-paper/15 pt-3 font-mono text-xs uppercase tracking-widest text-paper/60">Illustrative example. Not a real call or transaction.</p>
      </div>
    </>
  );
}
