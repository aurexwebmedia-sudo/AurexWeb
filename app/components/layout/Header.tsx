import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";

import { Logo } from "~/components/brand/Logo";
import { buttonVariants } from "~/components/ui/button";
import { ui } from "~/lib/i18n/ui";
import {
  localePath,
  switchLocalePath,
  t,
  type Locale,
} from "~/lib/i18n/types";
import { cn } from "~/lib/utils";

const navKeys = ["services", "about", "insights", "contact"] as const;

export function Header({ locale }: { locale: Locale }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome =
    location.pathname === `/${locale}` || location.pathname === `/${locale}/`;
  const overHero = isHome && !scrolled;

  useEffect(() => {
    // On home, stay transparent over the full film scrub; flip only once
    // the sticky frame is nearly done (segment height − viewport).
    const threshold = () => {
      if (!isHome) return 24;
      const segment = document.querySelector<HTMLElement>(".aa-segment");
      if (segment) {
        return Math.max(0, segment.offsetHeight - window.innerHeight * 0.15);
      }
      return Math.max(320, window.innerHeight * 5);
    };
    const onScroll = () => setScrolled(window.scrollY > threshold());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const otherLocale: Locale = locale === "en" ? "ar" : "en";
  const linkClass =
    "text-[0.72rem] font-medium tracking-[0.22em] uppercase text-stone/75 transition-colors hover:text-gold";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-white/10 bg-surface-dark/90 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-[var(--site-header-height)] w-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Logo to={localePath(locale)} variant="light" />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navKeys.map((key) => (
            <Link
              key={key}
              to={localePath(locale, `/${key}`)}
              className={linkClass}
            >
              {t(ui.nav[key], locale)}
            </Link>
          ))}
          <Link
            to={switchLocalePath(location.pathname, otherLocale)}
            className={linkClass}
            hrefLang={otherLocale}
          >
            {t(ui.language[otherLocale], locale)}
          </Link>
          <Link
            to={localePath(locale, "/contact")}
            className={cn(buttonVariants({ variant: "darkGold", size: "sm" }))}
          >
            {t(ui.cta.contact, locale)}
          </Link>
        </nav>

        <button
          type="button"
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-sm border border-stone/25 text-stone md:hidden",
          )}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <div
          className={cn(
            "border-t border-stone/10 bg-surface-dark md:hidden",
          )}
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {navKeys.map((key) => (
              <Link
                key={key}
                to={localePath(locale, `/${key}`)}
                className="py-3 text-sm tracking-[0.18em] text-stone uppercase"
              >
                {t(ui.nav[key], locale)}
              </Link>
            ))}
            <Link
              to={switchLocalePath(location.pathname, otherLocale)}
              className="py-3 text-sm tracking-[0.18em] text-gold uppercase"
            >
              {t(ui.language[otherLocale], locale)}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
