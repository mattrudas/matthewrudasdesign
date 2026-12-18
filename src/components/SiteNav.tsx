import { nav, site } from "@/lib/content";
import AboutNavItem from "./AboutNavItem";
import MobileMenu from "./MobileMenu";

/**
 * Top navigation. About opens the letter in a pop-up (AboutNavItem); the
 * /about page still exists for direct links.
 * Avatar GIF links home. On phones the links move into a hamburger menu
 * to the left of the avatar.
 */
export default function SiteNav({ pathname = "" }: { pathname?: string }) {
  const homeActive = pathname === "/";

  const menuItemClass =
    "w-full rounded-[10px] px-3 py-2.5 text-left text-foreground transition-colors active:bg-surface";

  return (
    <nav className="relative flex items-center gap-3 lg:gap-12" aria-label="Primary">
      <MobileMenu>
        {nav.map((item) =>
          item.href === "/about" ? (
            <AboutNavItem key={item.href} label={item.label} className={menuItemClass} />
          ) : (
            <a
              key={item.href}
              href={item.href}
              {...(item.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={menuItemClass}
            >
              {item.label}
            </a>
          ),
        )}
      </MobileMenu>

      <a
        href="/"
        aria-label="Home"
        aria-current={homeActive ? "page" : undefined}
        className="absolute left-1/2 shrink-0 -translate-x-1/2 lg:static lg:translate-x-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={site.avatar}
          alt=""
          width={48}
          height={48}
          className="avatar-flicker h-9 w-9 rounded-full object-cover lg:h-12 lg:w-12"
        />
      </a>

      <div className="hidden items-center gap-12 lg:flex">
      {nav.map((item) => {
        const external = item.href.startsWith("http");
        const isInternalPage =
          item.href.startsWith("/") && !item.href.startsWith("/#");
        const active =
          !external &&
          isInternalPage &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`));

        // About opens as a pop-up instead of navigating
        if (item.href === "/about") {
          return <AboutNavItem key={item.href} label={item.label} active={active} />;
        }

        return (
          <a
            key={item.href}
            href={item.href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            aria-current={active ? "page" : undefined}
            className={`transition-colors hover:text-accent ${
              active ? "text-accent" : "text-foreground"
            }`}
          >
            {item.label}
          </a>
        );
      })}
      </div>
    </nav>
  );
}
