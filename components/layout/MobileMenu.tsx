"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import type { NavLink } from "@/lib/nav";

/** Mobile nav: dialog-style overlay with focus trap, Esc to close, focus return. */
export function MobileMenu({
  links,
  phone,
  tel,
  email,
}: {
  links: NavLink[];
  phone: string;
  tel: string;
  email: string;
}) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = [btnRef.current, ...focusables()].filter(Boolean) as HTMLElement[];
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  return (
    <div className="flex items-center lg:hidden">
      <ThemeToggle />
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => (open ? close() : setOpen(true))}
        className="relative z-[60] flex size-12 items-center justify-center text-paper"
      >
        <span aria-hidden className="relative block h-3.5 w-6">
          <span className={`absolute left-0 h-0.5 w-full bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 top-1.5 h-0.5 w-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 h-0.5 w-full bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
      </button>
      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          // Anchored to the header, not the viewport: its backdrop blur would trap a fixed child in the 64px bar.
          className="absolute inset-x-0 top-full z-50 flex h-[calc(100dvh-var(--header-h))] flex-col overflow-y-auto overscroll-contain bg-surface px-5 pb-8 pt-2"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {links.map((l, i) => (
                <li key={l.href} className="hairline-b">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block py-4 font-display text-3xl uppercase ${i === links.length - 1 ? "text-accent-text" : "text-paper"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col gap-2 pt-8 font-mono text-sm">
            <a href={tel} className="text-paper">{phone}</a>
            <a href={`mailto:${email}`} className="text-mute">{email}</a>
          </div>
        </div>
      )}
    </div>
  );
}
