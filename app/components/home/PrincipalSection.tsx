import { Reveal } from "~/components/animations/Reveal";
import { principal } from "~/lib/content/firm";
import { t, type Locale } from "~/lib/i18n/types";

export function PrincipalSection({ locale }: { locale: Locale }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <Reveal>
          <div className="overflow-hidden bg-surface-dark-elevated">
            <img
              src={principal.image}
              alt={t(principal.imageAlt, locale)}
              className="aspect-[4/5] w-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="mt-5 border-l-2 border-gold pl-4">
            <p className="font-display text-2xl font-normal uppercase tracking-[0.14em] text-foreground">
              {principal.name}
            </p>
            <p className="mt-1 font-sans text-base text-gold">
              {t(principal.role, locale)}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={70} className="flex flex-col justify-center">
          <h2 className="font-display text-3xl font-normal uppercase tracking-[0.14em] text-foreground md:text-5xl">
            {t(principal.label, locale)}
          </h2>
          <div className="mt-6 space-y-5">
            {principal.paragraphs.map((paragraph) => (
              <p
                key={paragraph.en}
                className="font-sans text-base leading-relaxed text-foreground/75 md:text-lg"
              >
                {t(paragraph, locale)}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
