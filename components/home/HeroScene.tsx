"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { HeroFallback } from "./hero/HeroFallback";
import { ScrollOverlays, StaticCaptions } from "./hero/Overlays";
import { useHeroMode } from "./hero/useHeroMode";
import type { Progress } from "./hero/timeline";

const HeroCanvas = dynamic(() => import("./hero/HeroCanvas"), { ssr: false });

/**
 * Pinned, scroll-driven "Load. Negotiate. Roll." stage.
 * Desktop with WebGL: lazy R3F scene scrubbed by GSAP ScrollTrigger.
 * Otherwise (reduced motion, < 768px, no WebGL): animated SVG/CSS truck.
 */
export function HeroScene() {
  const mode = useHeroMode();
  const { resolvedTheme } = useTheme();
  const day = resolvedTheme !== "dark";
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [progress] = useState<Progress>(() => ({ current: 0 }));
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (mode !== "full" || !track.current) return;
    const el = track.current;
    // Load the 3D scene on the first sign of interaction (the scene is scroll-driven anyway) so first load stays fast.
    const go = () => setNear(true);
    const evs = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
    evs.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    const b = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "120px 0px" });
    b.observe(el);
    return () => { evs.forEach((e) => window.removeEventListener(e, go)); b.disconnect(); };
  }, [mode]);

  useEffect(() => {
    if (mode !== "full") return;
    let cleanup = () => {};
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !track.current || !stage.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const proxy = { v: 0 };
      const tween = gsap.to(proxy, {
        v: 1,
        ease: "none",
        onUpdate: () => { progress.current = proxy.v; },
        scrollTrigger: { trigger: track.current, start: () => `top ${parseFloat(getComputedStyle(stage.current!).top) || 0}px`, end: "bottom bottom", scrub: 0.5 },
      });
      cleanup = () => { tween.scrollTrigger?.kill(); tween.kill(); };
    });
    return () => { cancelled = true; cleanup(); progress.current = 0; };
  }, [mode, progress]);

  const trackCls =
    mode === "full" ? "h-[420vh]" : mode === "static" ? "" : "md:h-[420vh] motion-reduce:md:h-auto";
  const showCanvas = mode === "full" && near;

  return (
    <div ref={track} className={`relative ${trackCls}`}>
      {/* Page-colour fade so the white hero text area melts into the scene (sits outside .keep-dark so it follows the theme). */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-surface via-surface/70 to-transparent sm:h-48" />
      <div ref={stage} className="keep-dark sticky top-[var(--header-h,4rem)] h-[calc(100svh-var(--header-h,4rem))] min-h-[560px] overflow-hidden bg-charcoal text-paper">
        <div aria-hidden className="absolute inset-0">
          {!ready && <HeroFallback day={day} />}
          {showCanvas && (
            <div className={`absolute inset-0 ${ready ? "opacity-100" : "opacity-0"}`}>
              <HeroCanvas day={day} progress={progress} active={active} onReady={() => setReady(true)} />
            </div>
          )}
        </div>
        {mode === "full" ? <ScrollOverlays progress={progress} /> : <StaticCaptions />}
      </div>
    </div>
  );
}
