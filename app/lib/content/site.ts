import type { LocalizedString } from "~/lib/i18n/types";

export const site = {
  name: "Aurex Advisors",
  shortName: "Aurex",
  email: "hello@aurexadvisors.com",
  defaultTitle: {
    en: "Aurex Advisors | Strategic Advisory",
    ar: "أوركس أدفايزرز | استشارات استراتيجية",
  } satisfies LocalizedString,
  defaultDescription: {
    en: "Selective, principal-led advisory on cross-border transactions, capital strategy, governance and digital asset structures across the Gulf, Europe and Asia.",
    ar: "استشارات انتقائية يقودها الشريك الرئيسي في المعاملات العابرة للحدود واستراتيجية رأس المال والحوكمة وهياكل الأصول الرقمية عبر الخليج وأوروبا وآسيا.",
  } satisfies LocalizedString,
};
