import { Link } from "react-router";

import { Reveal } from "~/components/animations/Reveal";
import {
  practiceAreas,
  practiceAreasIntro,
} from "~/lib/content/practice-areas";
import { ui } from "~/lib/i18n/ui";
import { isLocale, localePath, t } from "~/lib/i18n/types";
import { pageMeta } from "~/lib/seo";

import type { Route } from "./+types/_marketing.$lang.services._index";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  return pageMeta({
    locale,
    title: t(ui.services.title, locale),
    description: t(practiceAreasIntro.subtitle, locale),
    path: "services",
  });
}

export function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  return { locale: params.lang };
}

export default function ServicesIndex({ loaderData }: Route.ComponentProps) {
  const { locale } = loaderData;

  return (
    <div className="pt-[var(--site-header-height)]">
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <p className="kicker">{t(ui.services.title, locale)}</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-normal uppercase tracking-[0.12em] text-foreground md:text-6xl">
            {t(practiceAreasIntro.title, locale)}
          </h1>
          <p className="mt-6 max-w-2xl font-sans text-lg text-foreground/65">
            {t(practiceAreasIntro.subtitle, locale)}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10">
          {practiceAreas.map((area, index) => (
            <Reveal key={area.slug} delayMs={index * 40}>
              <Link
                to={localePath(locale, `/services/${area.slug}`)}
                className="group grid overflow-hidden border border-border/80 md:grid-cols-2"
              >
                <div className="relative min-h-[16rem]">
                  <img
                    src={area.image}
                    alt={t(area.imageAlt, locale)}
                    className="absolute inset-0 size-full object-cover grayscale transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col justify-center bg-card px-6 py-10 md:px-10">
                  <p className="kicker">{t(area.label, locale)}</p>
                  <h2 className="mt-4 font-display text-3xl font-normal uppercase tracking-[0.08em] text-foreground md:text-4xl">
                    {t(area.title, locale)}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/65 md:text-base">
                    {t(area.body, locale)}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
