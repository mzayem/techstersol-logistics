"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Logo link: goes home at scroll 0, and on the home page scrolls back to the top. */
export function HomeLink({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      scroll
      aria-label={label}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        if (pathname === "/") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          window.scrollTo(0, 0);
        }
      }}
    >
      {children}
    </Link>
  );
}
