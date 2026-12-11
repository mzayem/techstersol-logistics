"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * On the home page, any "Find your fit" link (href "/dispatch-fit" or "#dispatch-fit")
 * smooth-scrolls to the Dispatch Fit section every time it is clicked.
 */
export function FitScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== "/") return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (href !== "/dispatch-fit" && href !== "#dispatch-fit" && href !== "/#dispatch-fit") return;
      const el = document.getElementById("dispatch-fit");
      if (!el) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      el.dispatchEvent(new CustomEvent("fit:focus"));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);
  return null;
}
