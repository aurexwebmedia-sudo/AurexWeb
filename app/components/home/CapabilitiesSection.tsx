import { Shield } from "lucide-react";

import { Reveal } from "~/components/animations/Reveal";
import { licenseNote } from "~/lib/content/firm";
import {
  advisoryCapabilities,
  advisoryCapabilitiesIntro,
} from "~/lib/content/practice-areas";
import { t, type Locale } from "~/lib/i18n/types";

export function CapabilitiesSection({ locale }: { locale: Locale }) {
  const left = advisoryCapabilities.filter((_, i) => i % 2 === 0);
  const right = advisoryCapabilities.filter((_, i) => i % 2 === 1);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-sans font-semibold text-4xl text-navy md:text-5xl">
              {t(advisoryCapabilitiesIntro.title, locale)}
            </h2>
            <div className="gold-rule-short mt-5" />
          </div>
          <p className="max-w-sm font-sans text-base text-navy/65 md:text-right">
            {t(advisoryCapabilitiesIntro.subtitle, locale)}
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-0 md:grid-cols-2">
        <CapabilityColumn items={left} locale={locale} />
        <CapabilityColumn items={right} locale={locale} bordered />
      </div>

      <Reveal className="mt-14 flex items-start gap-3 border-t border-border pt-8">
        <Shield className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
        <p className="max-w-3xl font-sans text-sm leading-relaxed text-navy/60">
          {t(licenseNote, locale)}
        </p>
      </Reveal>
    </section>
  );
}

function CapabilityColumn({
  items,
  locale,
  bordered,
}: {
  items: typeof advisoryCapabilities;
  locale: Locale;
  bordered?: boolean;
}) {
  return (
    <div
      className={
        bordered ? "md:border-l md:border-border md:pl-10" : "md:pr-10"
      }
    >
      {items.map((item, index) => (
        <Reveal key={item.title.en} delayMs={index * 40}>
          <article
            className={
              index === 0
                ? "pb-8"
                : "border-t border-border py-8 first:border-t-0"
            }
          >
            <h3 className="font-sans font-semibold text-2xl text-navy">
              {t(item.title, locale)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-navy/65">
              {t(item.body, locale)}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
