"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders children only when the block nears the viewport (or a "find your fit" click asks
 * for it). Keeps the heavy form out of the first load: less HTML, less hydration work.
 */
export function LazyMount({ children, fallback, minHeight = 640 }: { children: React.ReactNode; fallback?: React.ReactNode; minHeight?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => setShow(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) on(); }, { rootMargin: "900px 0px" });
    io.observe(el);
    document.getElementById("dispatch-fit")?.addEventListener("fit:focus", on);
    return () => {
      io.disconnect();
      document.getElementById("dispatch-fit")?.removeEventListener("fit:focus", on);
    };
  }, []);

  return (
    <div ref={ref} style={show ? undefined : { minHeight }}>
      {show ? children : fallback}
    </div>
  );
}
