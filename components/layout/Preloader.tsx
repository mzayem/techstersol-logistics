"use client";

import { useEffect, useId, useRef, useState } from "react";
import { GEOMETRY, type GeoNode, type Role } from "@/components/brand/geometry.generated";

/** Zoom centre in mark units: inside the solid trailer, so the hole can cover any screen. */
const ORIGIN = "translate(-69 -35)";
const START = 1.8;
const END = 150;
const HOLD_MS = 700; // full logo on screen, counted from the start of the page load
const MIN_HOLD_MS = 150; // pause kept when loading already used up the hold
const SLIDE_MS = 450; // name slides into the truck, truck moves to the centre
const OPEN_MS = 200;
const ZOOM_MS = 650;

/** The name is every part of the header lockup except its first node (the truck). */
const WORD = GEOMETRY.full.nodes.slice(1);

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function shape(n: GeoNode, color: (r: Role) => string, key: number) {
  switch (n.t) {
    case "rect":
      return <rect key={key} x={n.x} y={n.y} width={n.w} height={n.h} fill={color(n.role)} />;
    case "circle":
      return <circle key={key} cx={n.cx} cy={n.cy} r={n.r} fill={color(n.role)} />;
    case "path":
      return <path key={key} d={n.d} fill={color(n.role)} fillRule={n.eo ? "evenodd" : undefined} />;
    case "stroke":
      return (
        <path key={key} d={n.d} fill="none" stroke={color(n.role)} strokeWidth={n.sw} strokeMiterlimit={4} />
      );
    default:
      return null; // neither the truck nor the name has nested groups
  }
}

/**
 * Full-screen intro, once per page load: the header logo appears on charcoal,
 * the name slides into the truck, the truck turns into a cutout showing the
 * page, then zooms until the page fills the screen.
 */
export function Preloader() {
  const uid = useId().replace(/:/g, "");
  const root = useRef<HTMLDivElement>(null);
  const lockup = useRef<SVGSVGElement>(null);
  const truck = useRef<SVGGElement>(null);
  const word = useRef<SVGGElement>(null);
  const edge = useRef<SVGRectElement>(null);
  const hole = useRef<SVGGElement>(null);
  const paint = useRef<SVGGElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const skip = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(skip);
    }
    // Scripts are running, so the CSS failsafe is not needed.
    if (root.current) root.current.style.animation = "none";
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      // `now` is time since navigation, so a slow load shortens the hold.
      start ||= Math.max(HOLD_MS, now + MIN_HOLD_MS);
      const t = now - start;
      const box = lockup.current!;

      if (t < SLIDE_MS) {
        const p = ease(clamp(t / SLIDE_MS));
        // Lockup units per screen pixel, so the truck lands exactly on the cutout.
        const endScale = (START * 770) / box.getBoundingClientRect().width;
        const x = 105.6 + (385 - 105.6) * p;
        const y = 39.6 + (62 - 39.6) * p;
        const s = 1.6 + (endScale - 1.6) * p;
        truck.current!.setAttribute("transform", `translate(${x} ${y}) scale(${s}) ${ORIGIN}`);
        // The name is clipped at the truck's right edge, so it vanishes into it.
        edge.current!.setAttribute("x", String(x + 65 * s + 8 * p));
        word.current!.setAttribute("transform", `translate(${-580 * p} 0)`);
      } else {
        // Hand over to the cutout layer, drawn in the same place at the same size.
        box.style.display = "none";
        hole.current!.style.display = "";
        paint.current!.style.display = "";
        const o = t - SLIDE_MS;
        paint.current!.style.opacity = String(1 - clamp(o / OPEN_MS));
        const z = clamp((o - OPEN_MS) / ZOOM_MS);
        // Geometric scale with ease-in-out, so the zoom speed feels even.
        const transform = `scale(${START * (END / START) ** ease(z)}) ${ORIGIN}`;
        hole.current!.setAttribute("transform", transform);
        paint.current!.setAttribute("transform", transform);
        if (z >= 1) return setDone(true);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (done) return null;

  const grad = `preload-grad-${uid}`;
  const maskId = `preload-mask-${uid}`;
  const clipId = `preload-clip-${uid}`;
  const brand = (r: Role) => (r === "m" ? `url(#${grad})` : "#E8EAED");
  const truckNodes = GEOMETRY.mark.nodes;
  const initial = `scale(${START}) ${ORIGIN}`;
  const hidden = { display: "none" };

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <svg width="100%" height="100%">
        <defs>
          <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="36" y1="14" x2="136" y2="76">
            <stop offset="0" stopColor="#FFC24D" />
            <stop offset="0.55" stopColor="#F5A524" />
            <stop offset="1" stopColor="#E8860C" />
          </linearGradient>
        </defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="#fff" />
          <svg x="50%" y="50%" overflow="visible">
            <g ref={hole} transform={initial} style={hidden}>
              {truckNodes.map((n, i) => shape(n, () => "#000", i))}
            </g>
          </svg>
        </mask>
        <rect width="100%" height="100%" fill="#0B0F14" mask={`url(#${maskId})`} />
        <svg x="50%" y="50%" overflow="visible">
          <g ref={paint} transform={initial} style={hidden}>
            {truckNodes.map((n, i) => shape(n, brand, i))}
          </g>
        </svg>
      </svg>

      <svg ref={lockup} className="preloader-lockup" viewBox="0 0 770 124" overflow="visible">
        <clipPath id={clipId}>
          <rect ref={edge} x="214" y="-200" width="2000" height="600" />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <g ref={word}>
            <g className="preloader-word">{WORD.map((n, i) => shape(n, brand, i))}</g>
          </g>
        </g>
        <g ref={truck} transform={`translate(105.6 39.6) scale(1.6) ${ORIGIN}`}>
          <g className="preloader-truck">{truckNodes.map((n, i) => shape(n, brand, i))}</g>
        </g>
      </svg>
    </div>
  );
}
