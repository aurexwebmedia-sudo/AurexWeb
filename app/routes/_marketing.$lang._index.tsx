import { ArrivalHero } from "~/components/home/ArrivalHero";
import { CapabilitiesSection } from "~/components/home/CapabilitiesSection";
import { ContactBand } from "~/components/home/ContactBand";
import { CoverageSection } from "~/components/home/CoverageSection";
import { FaqSection } from "~/components/home/FaqSection";
import { FirmSection } from "~/components/home/FirmSection";
import { HowFirmWorksSection } from "~/components/home/HowFirmWorksSection";
import { InsightsStrip } from "~/components/home/InsightsStrip";
import { PracticeAreasSection } from "~/components/home/PracticeAreasSection";
import { PrincipalSection } from "~/components/home/PrincipalSection";
import { OrganizationJsonLd } from "~/components/seo/OrganizationJsonLd";
import { getPublishedInsights } from "~/lib/insights.server";
import { isLocale } from "~/lib/i18n/types";
import { pageMeta } from "~/lib/seo";

import type { Route } from "./+types/_marketing.$lang._index";

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.lang) ? params.lang : "en";
  return pageMeta({
    locale,
    description:
      "Aurex Advisors provides selective, principal-led advisory on cross-border transactions, capital strategy, governance and digital asset structures across the Gulf, Europe and Asia.",
  });
}

export async function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Response("Not Found", { status: 404 });
  const insights = await getPublishedInsights(params.lang, 3);
  return { locale: params.lang, insights };
}

export default function HomePage({ loaderData }: Route.ComponentProps) {
  const { locale, insights } = loaderData;

  return (
    <>
      <OrganizationJsonLd />
      <ArrivalHero locale={locale} />
      <FirmSection locale={locale} />
      <PracticeAreasSection locale={locale} />
      <HowFirmWorksSection locale={locale} />
      <CapabilitiesSection locale={locale} />
      <CoverageSection locale={locale} />
      <PrincipalSection locale={locale} />
      <InsightsStrip locale={locale} insights={insights} />
      <FaqSection locale={locale} />
      <ContactBand locale={locale} />
    </>
  );
}
