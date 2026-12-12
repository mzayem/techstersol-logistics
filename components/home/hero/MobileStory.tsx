"use client";
import { useEffect, useRef } from "react";
import { clamp01, lerp, SCENE, smooth, type Progress } from "./timeline";

/**
 * Phone version of the scroll story: a flat SVG rig driven by the same 0..1
 * progress as the desktop scene. Boxes load, the trailer closes, the truck rolls.
 * No WebGL and no animation library, so it stays cheap on mid-range phones.
 */
const FAR = "M0 120V70h40V40h50v50h30V55h60v65h40V30h45v90h50V60h70v60h40V45h55v75h70V65h50v55z";

// Cargo slots, filled from the front of the trailer (right) to the doors (left).
const BOXES = Array.from({ length: 8 }, (_, i) => ({
  x: 234 - Math.floor(i / 2) * 54,
  y: i % 2 ? 78 : 115,
  start: 0.035 + i * 0.033,
}));

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={168} r={16} fill="#0a0a0c" />
      <g data-wheel style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx={cx} cy={168} r={8} fill="#9aa3ad" />
        <rect x={cx - 1.5} y={160} width={3} height={16} fill="#f5a524" />
      </g>
    </g>
  );
}

export function MobileStory({ progress, active, day }: { progress: Progress; active: boolean; day: boolean }) {
  const city = useRef<HTMLDivElement>(null);
  const road = useRef<HTMLDivElement>(null);
  const dock = useRef<SVGGElement>(null);
  const truck = useRef<SVGGElement>(null);
  const side = useRef<SVGGElement>(null);
  const boxes = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = -1;
    const wheels = truck.current?.querySelectorAll<SVGGElement>("[data-wheel]") ?? [];
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const p = progress.current;
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      BOXES.forEach((b, i) => {
        const el = boxes.current[i];
        if (!el) return;
        const t = smooth(b.start, b.start + 0.06, p);
        el.style.opacity = String(smooth(b.start - 0.012, b.start + 0.004, p));
        el.setAttribute("transform", `translate(${lerp(4, b.x, t)} ${lerp(115, b.y, smooth(0.45, 1, t))})`);
      });
      if (side.current) side.current.style.opacity = String(smooth(0.3, 0.35, p));
      const s = clamp01((p - SCENE.rollStart) / (1 - SCENE.rollStart));
      const drive = s * s;
      dock.current?.setAttribute("transform", `translate(${-520 * drive} 0)`);
      // Centre the rig once the dock is gone, then let it pull ahead.
      truck.current?.setAttribute("transform", `translate(${-24 * smooth(0, 0.3, s) + 46 * smooth(0.6, 1, s)} 0)`);
      wheels.forEach((w) => { w.style.transform = `rotate(${drive * 2400}deg)`; });
      if (city.current) city.current.style.backgroundPositionX = `${-700 * drive}px`;
      if (road.current) road.current.style.backgroundPositionX = `${-1600 * drive}px`;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, active, day]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className={"absolute inset-0 " + (day ? "bg-gradient-to-b from-[#6fb0ec] via-[#b9dbf7] to-[#f1ead2]" : "bg-gradient-to-b from-charcoal via-navy to-[#3a2c22]")} />
      {/* Ground plane; the drawing sits on its top edge. */}
      <div className={"absolute inset-x-0 bottom-0 h-[34%] " + (day ? "bg-[#6b727b]" : "bg-[#15191f]")} />
      <div
        ref={city}
        className="absolute inset-x-0 bottom-[34%] h-[120px]"
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='120' fill='%23${day ? "7f9bb8" : "223a5e"}'><path d='${FAR}'/></svg>")`,
          backgroundSize: "600px 120px",
          backgroundRepeat: "repeat-x",
        }}
      />
      <div
        ref={road}
        className="absolute inset-x-0 bottom-[26%] h-1"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, #f4f2ee 0 60px, transparent 60px 160px)" }}
      />
      <svg viewBox="0 0 400 184" className="absolute inset-x-0 bottom-[34%] w-full overflow-visible" style={{ marginBottom: "-6px" }} fill="none">
        <g ref={dock}>
          <rect x="-200" y="150" width="256" height="34" fill="#3b424c" />
          <rect x="-200" y="150" width="256" height="5" fill="#f5a524" />
          <rect x="-200" y="34" width="208" height="6" fill="#3b424c" />
          <rect x="0" y="40" width="5" height="110" fill="#3b424c" />
        </g>
        <g ref={truck}>
          {/* Open trailer interior */}
          <rect x="62" y="70" width="228" height="80" fill="#2a313c" />
          {BOXES.map((b, i) => (
            <g key={i} ref={(el) => { boxes.current[i] = el; }} style={{ opacity: 0 }}>
              <rect width="50" height="31" fill="#c9995a" />
              <rect x="21" width="8" height="31" fill="#a87b42" />
              <rect y="31" width="50" height="4" fill="#6e5130" />
            </g>
          ))}
          {/* Side panel closes once loaded */}
          <g ref={side} style={{ opacity: 0 }}>
            <rect x="62" y="70" width="228" height="80" fill="#d6dbe1" />
            <rect x="62" y="96" width="228" height="10" fill="#f5a524" />
            {Array.from({ length: 10 }, (_, i) => (
              <rect key={i} x={76 + i * 22} y="70" width="2" height="80" fill="#aeb5bd" />
            ))}
          </g>
          <rect x="60" y="66" width="232" height="5" fill="#8b939d" />
          <rect x="60" y="150" width="232" height="7" fill="#14171c" />
          <rect x="288" y="66" width="4" height="84" fill="#8b939d" />
          <rect x="290" y="128" width="16" height="28" fill="#14171c" />
          <path d="M304 156V86h38l12 24h30v46z" fill={day ? "#12223a" : "#1d3557"} />
          <path d="M338 92h-4v18h15z" fill="#9fc3e8" />
          <rect x="310" y="92" width="20" height="18" fill="#9fc3e8" />
          <rect x="305" y="72" width="3" height="46" fill="#c9d0d8" />
          <rect x="304" y="126" width="80" height="4" fill="#f5a524" />
          <rect x="378" y="132" width="10" height="24" fill="#c9d0d8" />
          <rect x="381" y="135" width="6" height="8" fill="#fff0c0" />
          <Wheel cx={90} />
          <Wheel cx={124} />
          <Wheel cx={316} />
          <Wheel cx={364} />
        </g>
      </svg>
    </div>
  );
}
