"use client";

import { useEffect, useRef } from "react";

/**
 * Wraps the embedded form. On a `fit:focus` event (dispatched on #dispatch-fit by
 * the home-page link handler) it focuses the first form control without scrolling
 * and plays a brief amber highlight pulse (skipped for reduced motion).
 */
export function FitFocus({ children, sectionId = "dispatch-fit" }: { children: React.ReactNode; sectionId?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const onFocus = () => {
      const box = ref.current;
      if (!box) return;
      box.querySelector<HTMLElement>("input:not([disabled]), select, textarea, button:not([disabled])")?.focus({ preventScroll: true });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      box.animate(
        [
          { outline: "2px solid rgba(245,165,36,0)", outlineOffset: "0px" },
          { outline: "2px solid rgba(245,165,36,1)", outlineOffset: "8px", offset: 0.35 },
          { outline: "2px solid rgba(245,165,36,0.2)", outlineOffset: "4px", offset: 0.6 },
          { outline: "2px solid rgba(245,165,36,1)", outlineOffset: "8px", offset: 0.8 },
          { outline: "2px solid rgba(245,165,36,0)", outlineOffset: "14px" },
        ],
        { duration: 1600, easing: "ease-out" },
      );
    };
    section.addEventListener("fit:focus", onFocus);
    return () => section.removeEventListener("fit:focus", onFocus);
  }, [sectionId]);
  return <div ref={ref}>{children}</div>;
}
