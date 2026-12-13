import { AurexFaq } from "~/components/home/AurexFaq";
import { faqItems, faqTitle } from "~/lib/content/faq";
import { site } from "~/lib/content/site";
import { t, type Locale } from "~/lib/i18n/types";

export function FaqSection({ locale }: { locale: Locale }) {
  return (
    <AurexFaq
      title={[t(faqTitle[0], locale), t(faqTitle[1], locale)]}
      email={site.email}
      items={faqItems.map((item) => ({
        q: t(item.q, locale),
        a: t(item.a, locale),
      }))}
      defaultOpen={null}
    />
  );
}
