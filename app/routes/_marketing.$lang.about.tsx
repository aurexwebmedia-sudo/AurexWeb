import { CapabilitiesSection } from "~/components/home/CapabilitiesSection";
import { CoverageSection } from "~/components/home/CoverageSection";
import { FirmSection } from "~/components/home/FirmSection";
import { HowFirmWorksSection } from "~/components/home/HowFirmWorksSection";
import { PrincipalSection } from "~/components/home/PrincipalSection";
import { firm } from "~/lib/content/firm";
import { ui } from "~/lib/i18n/ui";
import { isLocale, t } from "~/lib/i18n/types";
import { pageMeta } from "~/lib/seo";

import type { Route } from "./+types/_marketing.$lang.about";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  return pageMeta({
    locale,
    title: t(ui.about.title, locale),
    description: t(firm.body, locale),
    path: "about",
  });
}

export function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  return { locale: params.lang };
}

export default function AboutPage({ loaderData }: Route.ComponentProps) {
  const { locale } = loaderData;

  return (
    <div className="pt-[var(--site-header-height)]">
      <FirmSection locale={locale} headingAs="h1" />
      <HowFirmWorksSection locale={locale} />
      <CapabilitiesSection locale={locale} />
      <CoverageSection locale={locale} />
      <PrincipalSection locale={locale} />
    </div>
  );
}
