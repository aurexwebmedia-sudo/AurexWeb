import { Link } from "react-router";

import { Reveal } from "~/components/animations/Reveal";
import { getPublishedInsights } from "~/lib/insights.server";
import { ui } from "~/lib/i18n/ui";
import { isLocale, localePath, t } from "~/lib/i18n/types";
import { pageMeta } from "~/lib/seo";

import type { Route } from "./+types/_marketing.$lang.insights._index";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  return pageMeta({
    locale,
    title: t(ui.insights.title, locale),
    description: t(ui.insights.intro, locale),
    path: "insights",
  });
}

export async function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  const insights = await getPublishedInsights(params.lang, 24);
  return { locale: params.lang, insights };
}

export default function InsightsIndex({ loaderData }: Route.ComponentProps) {
  const { locale, insights } = loaderData;

  return (
    <div className="pt-[var(--site-header-height)]">
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <p className="kicker">{t(ui.insights.title, locale)}</p>
          <h1 className="mt-5 font-display text-4xl text-foreground md:text-6xl">
            {t(ui.insights.title, locale)}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/65">
            {t(ui.insights.intro, locale)}
          </p>
        </Reveal>

        {insights.length === 0 ? (
          <div className="mt-16 max-w-xl border border-border/80 bg-card px-6 py-10 md:px-8">
            <p className="font-display text-2xl font-normal uppercase tracking-[0.08em] text-foreground">
              {t(ui.insights.empty, locale)}
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/65">
              {t(ui.insights.emptySupport, locale)}
            </p>
            <Link
              to={localePath(locale, "/contact")}
              className="mt-8 inline-block text-xs tracking-[0.22em] text-gold uppercase hover:text-foreground"
            >
              {t(ui.cta.contact, locale)}
            </Link>
          </div>
        ) : (
          <ul className="mt-16 divide-y divide-border">
            {insights.map((insight, index) => (
              <Reveal key={insight.slug} delayMs={index * 40}>
                <li className="py-8">
                  <Link
                    to={localePath(locale, `/insights/${insight.slug}`)}
                    className="group block"
                  >
                    <h2 className="font-display text-3xl font-normal uppercase tracking-[0.08em] text-foreground transition-colors group-hover:text-gold">
                      {insight.title}
                    </h2>
                    {insight.excerpt ? (
                      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/60 md:text-base">
                        {insight.excerpt}
                      </p>
                    ) : null}
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
