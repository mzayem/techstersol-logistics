"use client";

import { useEffect, useId, useRef, useState } from "react";
import { GEOMETRY, type GeoNode, type Role } from "@/components/brand/geometry.generated";

/** Zoom centre in mark units: inside the solid trailer, so the hole can cover any screen. */
const ORIGIN = "translate(-69 -35)";
const START = 1.8;
const END = 150;
const HOLD_MS = 900;
const OPEN_MS = 350;
const ZOOM_MS = 1000;

const BRAND: Record<Role, string> = { m: "#F5A524", d: "#E8EAED", w: "#E8EAED", a: "#E8EAED" };

function shape(n: GeoNode, fill: (r: Role) => string, key: number) {
  if (n.t === "rect")
    return <rect key={key} x={n.x} y={n.y} width={n.w} height={n.h} fill={fill(n.role)} />;
  if (n.t === "circle")
    return <circle key={key} cx={n.cx} cy={n.cy} r={n.r} fill={fill(n.role)} />;
  if (n.t === "path")
    return <path key={key} d={n.d} fill={fill(n.role)} fillRule={n.eo ? "evenodd" : undefined} />;
  return null; // the mark has no strokes or groups
}

/**
 * Full-screen intro, once per page load: the mark sits on charcoal, turns into
 * a cutout showing the page, then zooms until the page fills the screen.
 */
export function Preloader() {
  const maskId = `preload-${useId().replace(/:/g, "")}`;
  const hole = useRef<SVGGElement>(null);
  const paint = useRef<SVGGElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const skip = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(skip);
    }
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = now - start - HOLD_MS;
      if (paint.current)
        paint.current.style.opacity = String(1 - Math.min(Math.max(t / OPEN_MS, 0), 1));
      const z = Math.min(Math.max((t - OPEN_MS) / ZOOM_MS, 0), 1);
      // Geometric scale with ease-in-out, so the zoom speed feels even.
      const eased = z < 0.5 ? 4 * z ** 3 : 1 - (-2 * z + 2) ** 3 / 2;
      const transform = `scale(${START * (END / START) ** eased}) ${ORIGIN}`;
      hole.current?.setAttribute("transform", transform);
      paint.current?.setAttribute("transform", transform);
      if (z < 1) frame = requestAnimationFrame(tick);
      else setDone(true);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (done) return null;

  const nodes = GEOMETRY.mark.nodes;
  const initial = `scale(${START}) ${ORIGIN}`;
  return (
    <div className="preloader" aria-hidden="true">
      <svg width="100%" height="100%">
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="#fff" />
          <svg x="50%" y="50%" overflow="visible">
            <g ref={hole} transform={initial}>
              {nodes.map((n, i) => shape(n, () => "#000", i))}
            </g>
          </svg>
        </mask>
        <rect width="100%" height="100%" fill="#0B0F14" mask={`url(#${maskId})`} />
        <svg x="50%" y="50%" overflow="visible">
          <g ref={paint} transform={initial}>
            {nodes.map((n, i) => shape(n, (r) => BRAND[r], i))}
          </g>
        </svg>
      </svg>
    </div>
  );
}
