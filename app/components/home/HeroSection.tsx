import { Link } from "react-router";

import { Logo } from "~/components/brand/Logo";
import { buttonVariants } from "~/components/ui/button";
import { ui } from "~/lib/i18n/ui";
import { localePath, t, type Locale } from "~/lib/i18n/types";
import { cn } from "~/lib/utils";

export function HeroSection({ locale }: { locale: Locale }) {
  return (
    <section className="grain relative flex min-h-dvh items-end overflow-hidden bg-surface-dark text-stone">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_18%,rgba(181,147,91,0.16),transparent_42%),radial-gradient(ellipse_at_82%_72%,rgba(181,147,91,0.08),transparent_40%),linear-gradient(180deg,#0a0a0a_0%,#111_55%,#0a0a0a_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-24 h-[28rem] w-[28rem] rotate-12 border border-gold/15"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-36 md:px-8 md:pb-28">
        <div className="animate-fade-up max-w-3xl">
          <Logo
            to={localePath(locale)}
            variant="light"
            className="mb-10 pointer-events-none"
          />
          <div className="gold-rule mb-8 w-24" />
          <h1 className="font-display text-4xl leading-[1.15] tracking-[0.14em] text-stone md:text-6xl lg:text-7xl">
            {t(ui.home.heroHeadline, locale)}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-stone/70 md:text-lg">
            {t(ui.home.heroSupport, locale)}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to={localePath(locale, "/contact")}
              className={cn(buttonVariants({ variant: "darkGold", size: "lg" }))}
            >
              {t(ui.cta.contact, locale)}
            </Link>
            <Link
              to={localePath(locale, "/services")}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "border border-stone/20 text-stone hover:bg-stone/10 hover:text-stone",
              )}
            >
              {t(ui.cta.exploreServices, locale)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
