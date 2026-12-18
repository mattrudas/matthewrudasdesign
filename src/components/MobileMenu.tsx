"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Phones only: hamburger that reveals the top-nav links in a small,
 * softly animated menu. The menu stays mounted (just hidden) so the
 * About pop-up it opens isn't torn down when the menu closes.
 */
export default function MobileMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors active:bg-surface"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d={open ? "M6 6L18 18M18 6L6 18" : "M4 8.5H20M4 15.5H20"}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div
        id="mobile-menu"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a,button")) setOpen(false);
        }}
        className={`absolute top-full left-0 z-40 mt-2 flex w-56 flex-col rounded-[14px] bg-card p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.08)] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
