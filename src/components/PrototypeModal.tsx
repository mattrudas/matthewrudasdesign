"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

type PrototypeModalProps = {
  title: string;
  url: string;
  onClose: () => void;
  /** Optional versions of the prototype (e.g. Mobile / Web), shown as a toggle in the header. */
  options?: { label: string; url: string }[];
  /** "full" = near full screen (prototypes); "media" = narrow portrait (Instagram embeds). */
  variant?: "full" | "media" | "mobile";
};

/**
 * Modal that loads a live prototype (near full screen) or an embedded
 * video (narrow portrait) in an iframe, over a strong dark scrim.
 * Rendered only while open.
 */
export default function PrototypeModal({
  title,
  url,
  onClose,
  variant = "full",
  options,
}: PrototypeModalProps) {
  const titleId = useId();
  const [active, setActive] = useState(0);
  const src = options?.[active]?.url ?? url;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="proto-scrim fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`proto-modal flex h-full w-full flex-col overflow-hidden rounded-[20px] bg-card shadow-2xl ${
          variant === "media"
            ? "max-h-[880px] max-w-[540px]"
            : variant === "mobile"
              ? "max-h-[922px] max-w-[402px]"
              : ""
        }`}
      >
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-border pr-2 pl-5">
          <h2 id={titleId} className="min-w-0 flex-1 truncate text-sm text-foreground">
            {title}
          </h2>
          {options && options.length > 1 ? (
            <div
              role="group"
              aria-label="Prototype version"
              className="mx-3 flex shrink-0 rounded-full bg-surface p-0.5"
            >
              {options.map((o, i) => (
                <button
                  key={o.label}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`rounded-full px-3 py-1 text-sm transition-colors ${
                    i === active
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          ) : null}
          <div className="flex flex-1 justify-end">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close prototype"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-surface active:opacity-60"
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
          </div>
        </div>
        <iframe
          key={src}
          src={src}
          title={variant === "media" ? `${title} video` : `${title} prototype`}
          className="h-full w-full flex-1 border-0 bg-white"
        />
      </div>
    </div>,
    document.body,
  );
}
