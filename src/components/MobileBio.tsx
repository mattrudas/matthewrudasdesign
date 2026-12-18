"use client";

import { useState, type ReactNode } from "react";

/**
 * Phones only: the home bio sits behind a compact card so the work shows
 * first. Tapping the card expands the bio in place.
 */
export default function MobileBio({
  portrait,
  children,
}: {
  portrait: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-6 w-full min-w-0 rounded-[14px] bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_14px_rgba(0,0,0,0.06)] lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-bio"
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-opacity active:opacity-70"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portrait}
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 shrink-0 rounded-full object-cover"
        />
        <span className="min-w-0 flex-1 text-sm text-foreground">
          Learn a bit about me
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path
            d="M3.5 6L8 10.5L12.5 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        id="mobile-bio"
        hidden={!open}
        className="space-y-3 px-4 pb-4 text-sm text-muted-strong"
      >
        {children}
      </div>
    </div>
  );
}
