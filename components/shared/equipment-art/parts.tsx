import type { ReactNode } from "react";

/** Blueprint palette (fixed: the art panel is always navy). */
export const EQ = { panel: "#0F1B2D", line: "#E8EAED", accent: "#F5A524" } as const;
export const GROUND = 300;
export const WHEEL_Y = 274;

type P = { d: string; className?: string; opacity?: number };
/** Drawn (stroke-animated) path. pathLength=1 lets CSS draw it in. */
export function Draw({ d, className = "", opacity }: P) {
  return <path d={d} pathLength={1} className={`eq-d ${className}`} opacity={opacity} />;
}
export function Accent({ d, fill, opacity }: { d: string; fill?: boolean; opacity?: number }) {
  return (
    <path d={d} className="eq-a" stroke={EQ.accent} fill={fill ? EQ.accent : "none"} fillOpacity={fill ? 0.9 : undefined} opacity={opacity} />
  );
}

export function Wheel({ cx, cy = WHEEL_Y, r = 26 }: { cx: number; cy?: number; r?: number }) {
  return (
    <g className="eq-w">
      <circle cx={cx} cy={cy} r={r} pathLength={1} className="eq-d" />
      <path d={[0, 90, 180, 270].map((a) => { const t = (a * Math.PI) / 180; return `M${(cx + Math.cos(t) * r * 0.46).toFixed(1)} ${(cy + Math.sin(t) * r * 0.46).toFixed(1)}L${(cx + Math.cos(t) * r * 0.72).toFixed(1)} ${(cy + Math.sin(t) * r * 0.72).toFixed(1)}`; }).join("")} pathLength={1} className="eq-d" opacity={0.6} />
      <circle cx={cx} cy={cy} r={r * 0.72} pathLength={1} className="eq-d" opacity={0.45} />
      <circle cx={cx} cy={cy} r={r * 0.46} pathLength={1} className="eq-d" />
      <circle cx={cx} cy={cy} r={3} fill={EQ.line} stroke="none" />
    </g>
  );
}

export function Grid({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#fff" strokeOpacity={0.05} strokeWidth={1} />
        </pattern>
      </defs>
      <rect width="800" height="360" fill={EQ.panel} />
      <rect width="800" height="360" fill={`url(#${id})`} />
    </>
  );
}

export function RoadLine() {
  return (
    <g className="eq-a">
      <line x1="0" y1={GROUND + 18} x2="800" y2={GROUND + 18} stroke={EQ.line} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="22 16" />
      <line x1="24" y1={GROUND} x2="776" y2={GROUND} stroke={EQ.line} strokeOpacity={0.12} strokeWidth={1} />
    </g>
  );
}

export function Caption({ text }: { text: string }) {
  return (
    <text x="28" y="44" fill={EQ.accent} fontSize="15" letterSpacing="2.4" style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }} stroke="none">
      {text}
    </text>
  );
}

/** Semi tractor facing right. Origin: cab back at x=548, frame at y=252. */
export function Tractor({ dx = 0, fifthWheel = false }: { dx?: number; fifthWheel?: boolean }) {
  return (
    <g transform={`translate(${dx} 0)`}>
      <Draw d="M548 252V152H606L630 122H672Q684 122 690 134L706 200H736Q748 200 748 212V252" />
      <Draw d="M638 134H670L682 178H634Z" />
      <Draw d="M606 152V252" opacity={0.45} />
      <Draw d="M610 152V62H618V152" />
      <Draw d="M548 252H748" />
      <Draw d="M744 214V226" />
      <Draw d="M700 252V232H746" opacity={0.5} />
      <Draw d="M628 196H656" opacity={0.5} />
      <Draw d="M548 244H606V252" />
      <g className="eq-puff" opacity={0} aria-hidden>
        <circle cx={614} cy={54} r={4} /><circle cx={614} cy={54} r={4} style={{ animationDelay: "0.15s" }} /><circle cx={614} cy={54} r={4} style={{ animationDelay: "0.3s" }} />
      </g>
      {fifthWheel && <Accent d="M536 244H612M560 244L574 232H590L604 244" />}
      <Wheel cx={580} />
      <Wheel cx={626} />
      <Wheel cx={712} />
    </g>
  );
}

export function LandingGear({ x = 380, y = 236 }: { x?: number; y?: number }) {
  return <Draw d={`M${x} ${y}V${GROUND - 8}M${x - 14} ${GROUND - 4}H${x + 14}`} />;
}

export function ArtGroup({ children }: { children: ReactNode }) {
  return (
    <g className="eq-g" fill="none" stroke={EQ.line} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </g>
  );
}
