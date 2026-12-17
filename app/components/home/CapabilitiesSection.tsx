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
        <div className="grid gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-end md:gap-12">
          <h2 className="font-display text-4xl font-normal leading-[1.05] uppercase tracking-[0.14em] text-foreground md:text-6xl md:leading-[1.02]">
            {t(advisoryCapabilitiesIntro.title, locale)}
          </h2>
          <div className="max-w-xl md:justify-self-end md:text-right">
            <p className="font-sans text-base leading-[1.7] tracking-[0.01em] text-foreground/70 md:text-lg md:leading-[1.65]">
              {t(advisoryCapabilitiesIntro.subtitle, locale)}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-0 md:grid-cols-2">
        <CapabilityColumn items={left} locale={locale} />
        <CapabilityColumn items={right} locale={locale} bordered />
      </div>

      <Reveal className="mt-14 flex items-start gap-3 border-t border-border pt-8">
        <Shield className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
        <p className="max-w-3xl font-sans text-sm leading-relaxed text-foreground/60">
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
            <h3 className="font-display text-xl font-normal uppercase leading-snug tracking-[0.08em] text-foreground md:text-2xl">
              {t(item.title, locale)}
            </h3>
            <p className="mt-3 font-sans text-sm leading-[1.65] tracking-[0.01em] text-foreground/65">
              {t(item.body, locale)}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
