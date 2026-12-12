"use client";
import { useSyncExternalStore } from "react";

export type HeroMode = "pending" | "full" | "mobile" | "static";

let webgl: boolean | null = null;
function hasWebGL() {
  if (webgl !== null) return webgl;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  return webgl;
}

const queries = ["(prefers-reduced-motion: reduce)", "(min-width: 768px)", "(min-height: 560px)"];

function subscribe(cb: () => void) {
  const mqs = queries.map((q) => window.matchMedia(q));
  mqs.forEach((m) => m.addEventListener("change", cb));
  return () => mqs.forEach((m) => m.removeEventListener("change", cb));
}

function snapshot(): HeroMode {
  const reduce = window.matchMedia(queries[0]).matches;
  const wide = window.matchMedia(queries[1]).matches;
  if (reduce) return "static";
  if (wide) return hasWebGL() ? "full" : "static";
  // Phones get the flat scroll story; very short (landscape) screens cannot pin it.
  return window.matchMedia(queries[2]).matches ? "mobile" : "static";
}

/** "pending" on the server/first paint; then "full" (R3F), "mobile" (SVG scroll story) or "static". */
export function useHeroMode(): HeroMode {
  return useSyncExternalStore(subscribe, snapshot, () => "pending");
}
