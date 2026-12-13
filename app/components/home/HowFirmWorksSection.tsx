import { Columns3, Globe2, Lock, Target, UserRound } from "lucide-react";

import { Reveal } from "~/components/animations/Reveal";
import { FeatureSectionWithHoverEffects } from "~/components/ui/feature-section-with-hover-effects";
import { firmPrinciples, firmWorksIntro } from "~/lib/content/firm";
import { t, type Locale } from "~/lib/i18n/types";

const icons = {
  principal: UserRound,
  lock: Lock,
  globe: Globe2,
  target: Target,
  column: Columns3,
} as const;

export function HowFirmWorksSection({ locale }: { locale: Locale }) {
  const [lead, ...rest] = firmPrinciples;
  const LeadIcon = icons[lead.icon];

  const secondary = rest.map((principle, index) => {
    const Icon = icons[principle.icon];
    return {
      title: t(principle.title, locale),
      description: t(principle.body, locale),
      number: String(index + 2).padStart(2, "0"),
      icon: <Icon className="size-6" strokeWidth={1.5} aria-hidden />,
    };
  });

  return (
    <section className="border-y border-border/70 bg-stone">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-end md:gap-12">
            <h2 className="font-display text-4xl font-normal leading-[1.05] uppercase tracking-[0.14em] text-navy md:text-6xl md:leading-[1.02]">
              {t(firmWorksIntro.title, locale)}
            </h2>
            <div className="max-w-xl md:justify-self-end md:text-right">
              <p className="font-sans text-base leading-[1.7] tracking-[0.01em] text-navy/70 md:text-lg md:leading-[1.65]">
                {t(firmWorksIntro.subtitle, locale)}
              </p>
            </div>
          </div>
          <div className="mt-10 h-px w-full bg-gold/45" />
        </Reveal>

        {/* Asymmetric bento: principal lead + 2×2 hover grid */}
        <div className="mt-10 grid gap-3 pb-20 md:mt-12 md:gap-4 md:pb-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)] lg:items-stretch">
          <Reveal>
            <article className="group relative flex h-full min-h-[22rem] flex-col justify-center overflow-hidden rounded-sm bg-navy-deep px-8 py-10 text-stone md:min-h-[26rem] md:px-10 md:py-12 lg:px-12 lg:py-14">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse 80% 60% at 100% 0%, rgba(181, 147, 91, 0.22), transparent 55%),
                    linear-gradient(145deg, rgba(26, 43, 72, 0.4) 0%, transparent 50%)
                  `,
                }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -right-4 -bottom-8 font-display text-[9rem] leading-none text-stone/[0.06] select-none md:text-[12rem]"
              >
                01
              </span>

              <div className="relative z-10 flex max-w-md flex-col gap-5 md:gap-6">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex size-10 items-center justify-center border border-gold/45 text-gold">
                    <LeadIcon className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <p className="font-sans text-[0.68rem] font-medium leading-none tracking-[0.32em] text-gold uppercase">
                    01
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-[1.65rem] font-normal leading-[1.15] whitespace-nowrap uppercase tracking-[0.12em] text-stone md:text-3xl lg:text-[2.15rem]">
                    {t(lead.title, locale)}
                  </h3>
                  <div className="gold-rule-short mt-4" />
                </div>

                <p className="font-sans text-sm leading-[1.7] tracking-[0.015em] text-stone/70 md:text-[0.95rem] md:leading-[1.65]">
                  {t(lead.body, locale)}
                </p>
              </div>

              <span
                aria-hidden
                className="pointer-events-none absolute top-5 right-5 size-8 border-t border-r border-gold/40 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:top-7 md:right-7"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-5 left-5 size-8 border-b border-l border-gold/40 transition-transform duration-500 group-hover:-translate-x-0.5 group-hover:translate-y-0.5 md:bottom-7 md:left-7"
              />
            </article>
          </Reveal>

          <Reveal delayMs={80} className="min-h-0">
            <div className="h-full overflow-hidden rounded-sm border border-border/70 bg-stone-deep/30">
              <FeatureSectionWithHoverEffects
                features={secondary}
                columns={2}
                className="h-full max-w-none py-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
