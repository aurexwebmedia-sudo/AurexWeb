import { Link } from "react-router";

import { Reveal } from "~/components/animations/Reveal";
import type { InsightListItem } from "~/lib/insights.server";
import { ui } from "~/lib/i18n/ui";
import { localePath, t, type Locale } from "~/lib/i18n/types";

export function InsightsStrip({
  locale,
  insights,
}: {
  locale: Locale;
  insights: InsightListItem[];
}) {
  if (insights.length === 0) return null;

  return (
    <section className="border-t border-border/70 bg-[#faf8f5]">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[0.7rem] tracking-[0.32em] text-ink/45 uppercase">
                {t(ui.home.insightsTitle, locale)}
              </p>
              <div className="gold-rule mt-5 w-16" />
            </div>
            <Link
              to={localePath(locale, "/insights")}
              className="text-xs tracking-[0.22em] text-ink/55 uppercase hover:text-ink"
            >
              {t(ui.cta.viewAllInsights, locale)}
            </Link>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {insights.map((insight, index) => (
            <Reveal key={insight.slug} delayMs={index * 70}>
              <li>
                <Link
                  to={localePath(locale, `/insights/${insight.slug}`)}
                  className="group block"
                >
                  <p className="font-sans font-semibold text-2xl text-ink transition-colors group-hover:text-gold-deep">
                    {insight.title}
                  </p>
                  {insight.excerpt ? (
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">
                      {insight.excerpt}
                    </p>
                  ) : null}
                  <span className="mt-4 inline-block text-xs tracking-[0.2em] text-gold-deep uppercase">
                    {t(ui.cta.readMore, locale)}
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
