"use client";

import { useEffect, useRef, useState } from "react";
import { companies, projects, type Company } from "@/lib/content";
import ProjectItem from "./ProjectItem";

/** Small company marks, drawn in currentColor so they follow the pill's text color. */
const LOGOS: Record<Company, React.ReactNode> = {
  // The "N" from the NOVA wordmark
  NOVA: (
    <svg width="13" height="14" viewBox="0 0 27.5 29.5" fill="currentColor" aria-hidden="true">
      <rect y="0.001" width="6.39979" height="29.4941" />
      <rect x="21.0777" width="6.39979" height="29.4941" />
      <path d="M6.33105 7.37352L6.33105 0L7.65275 0L13.7047 6.26054L13.7047 14.6775L6.33105 7.37352Z" />
      <path d="M21.1465 22.1216V29.4951H19.8248L13.7728 23.2346L13.7728 14.8176L21.1465 22.1216Z" />
    </svg>
  ),
  // Checkmate mark (public/hover/checkmate-logo.svg)
  Checkmate: (
    <svg width="20" height="10" viewBox="0 0 34 16" fill="currentColor" aria-hidden="true">
      <path d="M22.8032 0L10.3285 15.0695V5.68801H0V15.9975L13.0006 16C18.2094 16 22.5668 13.8123 25.695 10.0332L34 0.000839826L22.8032 0Z" />
    </svg>
  ),
  // The stacked WS/WW mark from whatshouldwewatch.tv
  Whatshouldwewatch: (
    <svg width="14" height="14" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
      <g fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="22" textAnchor="middle">
        <text x="10.5" y="18">W</text>
        <text x="30" y="18">S</text>
        <text x="10.5" y="39">W</text>
        <text x="30" y="39">W</text>
      </g>
    </svg>
  ),
};

type Tab = "All" | Company;

/** Alternate companies, spreading each one's projects evenly through the list so no company bunches up at the end.
 *  Each project is placed at (its index / its company's count); ties keep company order, so every list starts with NOVA. */
function interleave<T>(groups: T[][]): T[] {
  return groups
    .flatMap((g, gi) => g.map((item, i) => ({ item, at: i / g.length, gi })))
    .sort((x, y) => x.at - y.at || x.gi - y.gi)
    .map((x) => x.item);
}
const TABS: Tab[] = ["All", ...companies];

/** Work list with All / NOVA / Checkmate / Whatshouldwewatch pills. All (every project, alternating between companies) is selected by default. */
export default function WorkFeed() {
  const [active, setActive] = useState<Tab>("All");
  // Soft shadow under the pinned pills only once the work card has scrolled
  const barRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const scroller = barRef.current?.closest("main");
    if (!scroller) return;
    const onScroll = () => setScrolled(scroller.scrollTop > 0);
    onScroll();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, []);
  const visible =
    active === "All"
      ? interleave(companies.map((company) => projects.filter((project) => project.company === company)))
      : projects.filter((project) => project.company === active);

  return (
    <>
      {/* Pills stay pinned to the top of the work card while the list scrolls (desktop) */}
      <div
        ref={barRef}
        className={`mb-6 transition-shadow duration-200 lg:sticky lg:top-0 lg:z-10 lg:-mx-6 lg:mb-0 lg:bg-card lg:px-6 lg:pt-3 lg:pb-[17px] ${
          scrolled ? "lg:shadow-[0_6px_14px_-8px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
      {/* Phones: full-width divider and a section label, since the work follows the intro in one column */}
      <div aria-hidden="true" className="-mx-6 mb-8 h-1 bg-border lg:hidden" />
      <h2 className="mb-4 text-xl text-foreground lg:hidden">My work</h2>
      <div role="group" aria-label="Filter work by company" className="-mx-1 flex h-12 items-center gap-2 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TABS.map((company) => {
          const selected = company === active;
          return (
            <button
              key={company}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(company)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors ${
                selected
                  ? "border-button bg-button text-button-contrast"
                  : "border-border text-muted-strong hover:text-foreground"
              }`}
            >
              {company !== "All" && LOGOS[company]}
              {company}
            </button>
          );
        })}
      </div>
      </div>

      <div className="space-y-8">
        {visible.map((project) => (
          <ProjectItem key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
