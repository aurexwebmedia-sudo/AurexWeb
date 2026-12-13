import { Reveal } from "~/components/animations/Reveal";
import { WorldMap, type MapDot } from "~/components/ui/map";
import { coverage } from "~/lib/content/firm";
import { t, type Locale } from "~/lib/i18n/types";

/** Hub-and-spoke routes — Doha label offset so it doesn’t sit under Dubai */
const coverageDots: MapDot[] = [
  {
    start: {
      lat: 25.2048,
      lng: 55.2708,
      label: "Dubai",
      labelOffset: { y: -6 },
    },
    end: {
      lat: 25.2854,
      lng: 51.531,
      label: "Doha",
      // Sit left + below the pin so it clears Dubai
      labelOffset: { x: -58, y: 28 },
    },
  },
  {
    start: { lat: 25.2048, lng: 55.2708 },
    end: { lat: 41.0082, lng: 28.9784, label: "Istanbul", labelOffset: { y: -4 } },
  },
  {
    start: { lat: 25.2048, lng: 55.2708 },
    end: { lat: 51.5074, lng: -0.1278, label: "London", labelOffset: { y: -8 } },
  },
  {
    start: { lat: 25.2048, lng: 55.2708 },
    end: {
      lat: 1.3521,
      lng: 103.8198,
      label: "Singapore",
      labelOffset: { y: 22 },
    },
  },
  {
    start: { lat: 41.0082, lng: 28.9784 },
    end: { lat: 51.5074, lng: -0.1278 },
  },
];

export function CoverageSection({ locale }: { locale: Locale }) {
  return (
    <section className="border-y border-border/70 bg-stone">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-end md:gap-12">
            <h2 className="font-display text-4xl font-normal leading-[1.05] uppercase tracking-[0.14em] text-navy md:text-6xl md:leading-[1.02]">
              {t(coverage.title, locale)}
            </h2>
            <div className="max-w-xl md:justify-self-end md:text-right">
              <p className="font-sans text-base leading-[1.7] tracking-[0.01em] text-navy/70 md:text-lg md:leading-[1.65]">
                {t(coverage.subtitle, locale)}
              </p>
            </div>
          </div>
          <div className="mt-10 h-px w-full bg-gold/45" />
        </Reveal>

        <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-12">
          <Reveal>
            <ul className="space-y-4">
              {coverage.points.map((point, index) => (
                <li key={point.en} className="flex items-start gap-4">
                  <span className="mt-1 font-sans text-[0.62rem] font-medium tracking-[0.28em] text-gold uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-sans text-base leading-relaxed text-navy/80 md:text-lg">
                    {t(point, locale)}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delayMs={80}>
            <WorldMap dots={coverageDots} lineColor="#B5935B" showLabels />
          </Reveal>
        </div>
      </div>

      <div className="mt-12 border-t border-border/80 md:mt-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-5 text-[0.72rem] tracking-[0.22em] text-navy/70 uppercase md:px-8">
          {coverage.cities.map((city, index) => (
            <span key={city} className="inline-flex items-center gap-6">
              {index > 0 ? (
                <span className="hidden h-3 w-px bg-border md:inline-block" />
              ) : null}
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
