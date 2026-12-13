import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "~/components/animations/Reveal";
import {
  practiceAreas,
  practiceAreasIntro,
} from "~/lib/content/practice-areas";
import { ui } from "~/lib/i18n/ui";
import { localePath, t, type Locale } from "~/lib/i18n/types";

export function PracticeAreasSection({ locale }: { locale: Locale }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="grid gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-end md:gap-12">
          <h2 className="font-display text-4xl font-normal uppercase tracking-[0.12em] text-navy md:text-6xl">
            {t(practiceAreasIntro.title, locale)}
          </h2>
          <div className="max-w-xl md:justify-self-end md:text-right">
            <p className="font-sans text-base leading-relaxed text-navy/70 md:text-lg">
              {t(practiceAreasIntro.subtitle, locale)}
            </p>
          </div>
        </div>
        <div className="mt-10 h-px w-full bg-gold/45" />
      </Reveal>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {practiceAreas.map((area, index) => (
          <Reveal key={area.slug} delayMs={index * 60}>
            <Link
              to={localePath(locale, `/services/${area.slug}`)}
              className="group relative block aspect-[3/5] overflow-hidden rounded-sm bg-navy"
            >
              <img
                src={area.image}
                alt={t(area.imageAlt, locale)}
                className="absolute inset-0 size-full object-cover grayscale transition-[transform,filter] duration-700 group-hover:scale-[1.04] group-hover:grayscale-[40%]"
                loading="lazy"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `
                    linear-gradient(
                      to top,
                      rgba(10, 10, 10, 0.92) 0%,
                      rgba(26, 43, 72, 0.55) 42%,
                      rgba(26, 43, 72, 0.28) 100%
                    ),
                    linear-gradient(
                      105deg,
                      transparent 0%,
                      rgba(181, 147, 91, 0.12) 55%,
                      transparent 100%
                    )
                  `,
                }}
              />
              <div className="absolute inset-x-0 top-0 p-5">
                <p className="font-sans text-[0.62rem] font-medium tracking-[0.28em] text-gold uppercase">
                  {t(area.label, locale)}
                </p>
                <h3 className="mt-3 font-display text-xl font-normal uppercase leading-snug tracking-[0.08em] text-stone md:text-2xl">
                  {t(area.title, locale)}
                </h3>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="gold-rule-short mb-3 opacity-80 transition-opacity group-hover:opacity-100" />
                <p className="font-sans text-sm leading-relaxed text-stone/75">
                  {t(area.summary, locale)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[0.68rem] font-medium tracking-[0.22em] text-gold uppercase transition-colors group-hover:text-stone">
                  {t(ui.cta.view, locale)}
                  <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
