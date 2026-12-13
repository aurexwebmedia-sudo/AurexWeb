import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "~/components/animations/Reveal";
import { firm } from "~/lib/content/firm";
import { ui } from "~/lib/i18n/ui";
import { localePath, t, type Locale } from "~/lib/i18n/types";

const PANEL_COUNT = firm.panels.length;

export function FirmSection({ locale }: { locale: Locale }) {
  return (
    <section className="border-b border-border/70 bg-stone">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-end md:gap-12">
            <h2 className="font-display text-4xl font-normal uppercase tracking-[0.12em] text-navy md:text-6xl">
              {t(firm.title, locale)}
            </h2>
            <div className="max-w-xl md:justify-self-end md:text-right">
              <p className="font-sans text-base leading-relaxed text-navy/70 md:text-lg">
                {t(firm.body, locale)}{" "}
                <Link
                  to={localePath(locale, "/about")}
                  className="inline-flex items-center gap-1.5 font-medium text-gold-deep underline decoration-gold/50 underline-offset-4 transition-colors hover:text-navy hover:decoration-navy"
                >
                  {t(ui.cta.learnMore, locale)}
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-10 h-px w-full bg-gold/45" />
        </Reveal>

        <div
          className="mt-10 flex flex-col gap-[var(--firm-gap)] pb-20 md:mt-12 md:pb-28 [--firm-gap:0.75rem] md:[--firm-gap:1rem]"
        >
          {firm.panels.map((panel, index) => (
            <Reveal key={panel.title.en} delayMs={index * 70}>
              <article className="group relative aspect-[3/1] min-h-[9.5rem] w-full overflow-hidden rounded-sm bg-surface-dark md:aspect-[3.5/1] md:min-h-[11rem]">
                {/* Same image, offset so cards + gutters read as one continuous frame */}
                <img
                  src={firm.image}
                  alt=""
                  aria-hidden
                  className="absolute left-0 w-full max-w-none object-cover object-center"
                  style={{
                    height: `calc(${PANEL_COUNT * 100}% + ${(PANEL_COUNT - 1)} * var(--firm-gap))`,
                    top: `calc(${index} * -100% - ${index} * var(--firm-gap))`,
                  }}
                  loading="lazy"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `
                      linear-gradient(
                        105deg,
                        transparent 0%,
                        rgba(181, 147, 91, ${0.08 + index * 0.04}) 48%,
                        rgba(181, 147, 91, ${0.14 + index * 0.05}) 62%,
                        transparent 100%
                      ),
                      linear-gradient(
                        to right,
                        rgba(10, 10, 10, 0.82) 0%,
                        rgba(10, 10, 10, 0.42) 40%,
                        rgba(26, 43, 72, 0.12) 100%
                      )
                    `,
                  }}
                />
                <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center p-5 md:p-8 lg:px-10">
                  <p className="font-sans text-[0.58rem] font-medium tracking-[0.28em] text-gold uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-normal uppercase tracking-[0.14em] text-stone md:text-3xl">
                    {t(panel.title, locale)}
                  </h3>
                  <div className="gold-rule-short mt-3 mb-3" />
                  <p className="max-w-md font-sans text-sm leading-relaxed text-stone/75">
                    {t(panel.text, locale)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <span className="sr-only">{t(firm.imageAlt, locale)}</span>
      </div>
    </section>
  );
}
