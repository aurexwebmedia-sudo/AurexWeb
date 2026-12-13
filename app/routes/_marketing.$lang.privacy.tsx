import { site } from "~/lib/content/site";
import { ui } from "~/lib/i18n/ui";
import { isLocale, t } from "~/lib/i18n/types";
import { pageMeta } from "~/lib/seo";

import type { Route } from "./+types/_marketing.$lang.privacy";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  return pageMeta({
    locale,
    title: t(ui.legal.privacy, locale),
    path: "privacy",
  });
}

export function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  return { locale: params.lang };
}

export default function PrivacyPage({ loaderData }: Route.ComponentProps) {
  const { locale } = loaderData;

  return (
    <div className="pt-[var(--site-header-height)]">
      <article className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
        <h1 className="font-display text-4xl text-ink md:text-5xl">
          {t(ui.legal.privacy, locale)}
        </h1>
        <div className="gold-rule mt-6 w-16" />
        <div className="mt-10 space-y-4 text-sm leading-relaxed text-ink/70">
          <p>
            {locale === "ar"
              ? `تحترم ${site.name} خصوصيتك. تُستخدم المعلومات المقدمة عبر نموذج التواصل فقط للرد على استفسارك وإدارة العلاقة المهنية.`
              : `${site.name} respects your privacy. Information submitted through our contact form is used only to respond to your enquiry and manage the professional relationship.`}
          </p>
          <p>
            {locale === "ar"
              ? "لا نبيع بياناتك الشخصية. قد نشارك المعلومات مع مزودي خدمات موثوقين عند الضرورة لتشغيل الموقع أو التواصل معك."
              : "We do not sell personal data. We may share information with trusted service providers only as needed to operate the website or communicate with you."}
          </p>
          <p>
            {locale === "ar"
              ? `للاستفسارات المتعلقة بالخصوصية، راسلنا على ${site.email}.`
              : `For privacy questions, contact us at ${site.email}.`}
          </p>
        </div>
      </article>
    </div>
  );
}
