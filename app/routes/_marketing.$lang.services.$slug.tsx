import { Link } from "react-router";

import { Reveal } from "~/components/animations/Reveal";
import { buttonVariants } from "~/components/ui/button";
import { getPracticeAreaBySlug } from "~/lib/content/practice-areas";
import { ui } from "~/lib/i18n/ui";
import { isLocale, localePath, t } from "~/lib/i18n/types";
import { pageMeta } from "~/lib/seo";
import { cn } from "~/lib/utils";

import type { Route } from "./+types/_marketing.$lang.services.$slug";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  const area = getPracticeAreaBySlug(params.slug ?? "");
  if (!area) return pageMeta({ locale, path: "services" });
  return pageMeta({
    locale,
    title: t(area.title, locale),
    description: t(area.summary, locale),
    path: `services/${area.slug}`,
  });
}

export function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  const area = getPracticeAreaBySlug(params.slug ?? "");
  if (!area) throw new Response("Not Found", { status: 404 });
  return { locale: params.lang, area };
}

export default function ServiceDetail({ loaderData }: Route.ComponentProps) {
  const { locale, area } = loaderData;

  return (
    <div className="pt-[var(--site-header-height)]">
      <section className="grid md:grid-cols-2">
        <Reveal className="flex flex-col justify-center px-5 py-16 md:px-12 md:py-28 lg:px-20">
          <Link
            to={localePath(locale, "/services")}
            className="text-xs tracking-[0.22em] text-navy/45 uppercase hover:text-navy"
          >
            {t(ui.cta.backToServices, locale)}
          </Link>
          <p className="overline mt-10">{t(area.label, locale)}</p>
          <div className="gold-rule-short mt-4" />
          <h1 className="mt-8 font-display text-4xl text-navy md:text-5xl lg:text-6xl">
            {t(area.title, locale)}
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-navy/70">
            {t(area.body, locale)}
          </p>
          <Link
            to={localePath(locale, "/contact")}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "mt-12 w-fit",
            )}
          >
            {t(ui.cta.contact, locale)}
          </Link>
        </Reveal>
        <div className="relative min-h-[22rem] md:min-h-[70vh]">
          <img
            src={area.image}
            alt={t(area.imageAlt, locale)}
            className="absolute inset-0 size-full object-cover"
            loading="eager"
          />
        </div>
      </section>
    </div>
  );
}
