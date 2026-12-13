import { site } from "~/lib/content/site";
import { ui } from "~/lib/i18n/ui";
import { isLocale, t } from "~/lib/i18n/types";
import { pageMeta } from "~/lib/seo";

import type { Route } from "./+types/_marketing.$lang.terms";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  return pageMeta({
    locale,
    title: t(ui.legal.terms, locale),
    path: "terms",
  });
}

export function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  return { locale: params.lang };
}

export default function TermsPage({ loaderData }: Route.ComponentProps) {
  const { locale } = loaderData;

  return (
    <div className="pt-[var(--site-header-height)]">
      <article className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
        <h1 className="font-display text-4xl text-ink md:text-5xl">
          {t(ui.legal.terms, locale)}
        </h1>
        <div className="gold-rule mt-6 w-16" />
        <div className="mt-10 space-y-4 text-sm leading-relaxed text-ink/70">
          <p>
            {locale === "ar"
              ? `يقدم موقع ${site.name} معلومات عامة حول خدمات الاستشارات الاستراتيجية. لا يُعد المحتوى على هذا الموقع مشورة استثمارية أو قانونية أو مالية.`
              : `The ${site.name} website provides general information about our strategic advisory services. Content on this site is not investment, legal or financial advice.`}
          </p>
          <p>
            {locale === "ar"
              ? "أي علاقة مهنية تخضع لاتفاقيات مشاركة منفصلة وشروط مكتوبة متفق عليها بين الأطراف."
              : "Any professional engagement is governed by separate engagement letters and written terms agreed between the parties."}
          </p>
          <p>
            {locale === "ar"
              ? `للاستفسارات، راسلنا على ${site.email}.`
              : `For questions, contact us at ${site.email}.`}
          </p>
        </div>
      </article>
    </div>
  );
}
