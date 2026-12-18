"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Phones only: the home bio sits behind a compact card so the work shows
 * first. Tapping the card opens the bio in a pop-up, styled like About's.
 */
export default function MobileBio({
  portrait,
  children,
}: {
  portrait: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  /* Let the fade-out play before unmounting */
  const close = () => setClosing(true);

  useEffect(() => {
    if (!closing) return;
    const t = window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 320);
    return () => window.clearTimeout(t);
  }, [closing]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="mt-6 flex w-full min-w-0 items-center gap-3 rounded-[14px] bg-card px-4 py-3 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_14px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 ease-out active:scale-[0.985] active:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_2px_8px_rgba(0,0,0,0.05)] lg:hidden"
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
          className="shrink-0 text-muted"
        >
          <path
            d="M6 3.5L10.5 8L6 12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open
        ? createPortal(
            <div
              className="bio-scrim fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
              data-closing={closing}

            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="About me"
                className="bio-modal relative flex max-h-full w-full max-w-[800px] flex-col overflow-hidden rounded-[20px] bg-card"
              >
                <button
                  type="button"
                  onClick={close}
                  autoFocus
                  aria-label="Close"
                  className="absolute top-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-card transition-colors hover:bg-surface active:opacity-60"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M12 4L4 12M4 4l8 8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
                <article className="min-h-0 space-y-3 overflow-y-auto overscroll-contain p-6 pr-12 text-[15px] font-light leading-[normal] text-foreground">
                  {children}
                </article>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
