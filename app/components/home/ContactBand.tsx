import { Link } from "react-router";

import { Reveal } from "~/components/animations/Reveal";
import { buttonVariants } from "~/components/ui/button";
import { ui } from "~/lib/i18n/ui";
import { localePath, t, type Locale } from "~/lib/i18n/types";
import { cn } from "~/lib/utils";

export function ContactBand({ locale }: { locale: Locale }) {
  return (
    <section className="bg-navy-deep text-stone">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center md:px-8 md:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-normal uppercase tracking-[0.1em] text-stone md:text-5xl">
            {t(ui.home.contactBandTitle, locale)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone/65 md:text-base">
            {t(ui.home.contactBandSupport, locale)}
          </p>
        </Reveal>
        <Reveal delayMs={80}>
          <Link
            to={localePath(locale, "/contact")}
            className={cn(buttonVariants({ variant: "darkGold", size: "lg" }))}
          >
            {t(ui.cta.contact, locale)}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
