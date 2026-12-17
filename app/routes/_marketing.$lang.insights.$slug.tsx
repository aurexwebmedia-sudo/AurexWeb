import { Link } from "react-router";

import { Reveal } from "~/components/animations/Reveal";
import { getInsightBySlug } from "~/lib/insights.server";
import { ui } from "~/lib/i18n/ui";
import { isLocale, localePath, t } from "~/lib/i18n/types";
import { pageMeta } from "~/lib/seo";

import type { Route } from "./+types/_marketing.$lang.insights.$slug";

export function meta({ data, params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  const insight = data?.insight;
  if (!insight) return pageMeta({ locale, path: "insights" });
  return pageMeta({
    locale,
    title: insight.metaTitle || insight.title,
    description: insight.metaDescription || insight.excerpt || undefined,
    path: `insights/${insight.slug}`,
  });
}

export async function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  const insight = await getInsightBySlug(params.slug ?? "", params.lang);
  if (!insight) throw new Response("Not Found", { status: 404 });
  return { locale: params.lang, insight };
}

export default function InsightDetail({ loaderData }: Route.ComponentProps) {
  const { locale, insight } = loaderData;

  return (
    <div className="pt-[var(--site-header-height)]">
      <article className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <Link
            to={localePath(locale, "/insights")}
            className="text-xs tracking-[0.22em] text-muted-foreground uppercase hover:text-foreground"
          >
            {t(ui.cta.backToInsights, locale)}
          </Link>
          <h1 className="mt-8 font-display text-4xl text-foreground md:text-6xl">
            {insight.title}
          </h1>
          {insight.publishedAt ? (
            <p className="mt-4 text-sm text-muted-foreground">
              {new Date(insight.publishedAt).toLocaleDateString(
                locale === "ar" ? "ar" : "en-GB",
                { year: "numeric", month: "long", day: "numeric" },
              )}
            </p>
          ) : null}
          <div
            className="prose-aurex mt-10 space-y-4 text-base leading-relaxed text-foreground/75 [&_a]:text-gold [&_h2]:font-sans [&_h2]:font-semibold [&_h2]:text-3xl [&_h2]:text-foreground [&_p]:mb-4"
            dangerouslySetInnerHTML={{ __html: insight.content }}
          />
        </Reveal>
      </article>
    </div>
  );
}
