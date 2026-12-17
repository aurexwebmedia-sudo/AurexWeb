import { useCallback, useEffect, useRef } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";

import { buttonVariants } from "~/components/ui/button";
import { ui } from "~/lib/i18n/ui";
import { localePath, t, type Locale } from "~/lib/i18n/types";
import { cn } from "~/lib/utils";

const FILM = "/video/aurex-arrival.mp4";
const POSTER = "/video/aurex-arrival-poster.jpg";
const FRAME_RATE = 24;
/** Hold just short of the last frame so seeking never fires `ended`. */
const HALT = 9.85;
const FILM_END = 0.92;
const ZOOM = 0.04;
const HUB = 3;

const TRAVEL: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.18, 1.2],
  [0.34, 3.1],
  [0.5, 4.6],
  [0.68, 6.4],
  [0.82, 8.1],
  [FILM_END, HALT],
];

const TANGENTS = (() => {
  const n = TRAVEL.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    d.push((TRAVEL[i + 1][1] - TRAVEL[i][1]) / (TRAVEL[i + 1][0] - TRAVEL[i][0]));
  }
  const m = new Array<number>(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i += 1) {
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  }
  for (let i = 0; i < n - 1; i += 1) {
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const q = a * a + b * b;
    if (q > 9) {
      const tScale = 3 / Math.sqrt(q);
      m[i] = tScale * a * d[i];
      m[i + 1] = tScale * b * d[i];
    }
  }
  return m;
})();

const filmTime = (p: number) => {
  if (p >= FILM_END) return HALT;
  let i = 0;
  while (i < TRAVEL.length - 2 && p > TRAVEL[i + 1][0]) i += 1;
  const [x0, y0] = TRAVEL[i];
  const [x1, y1] = TRAVEL[i + 1];
  const h = x1 - x0;
  const u = Math.min(1, Math.max(0, (p - x0) / h));
  const u2 = u * u;
  const u3 = u2 * u;
  return (
    (2 * u3 - 3 * u2 + 1) * y0 +
    (u3 - 2 * u2 + u) * h * TANGENTS[i] +
    (-2 * u3 + 3 * u2) * y1 +
    (u3 - u2) * h * TANGENTS[i + 1]
  );
};

type Beat = { enter: readonly [number, number]; exit: readonly [number, number] };
const SHOWN = [-1, -0.5] as const;
const NEVER = [2, 2] as const;

const BEATS = {
  kicker: { enter: SHOWN, exit: [0.14, 0.2] },
  title: { enter: SHOWN, exit: [0.15, 0.22] },
  openCta: { enter: SHOWN, exit: [0.15, 0.22] },
  note: { enter: [0.36, 0.42], exit: [0.54, 0.6] },
  closeKicker: { enter: [0.72, 0.78], exit: NEVER },
  closeTitle: { enter: [0.74, 0.8], exit: NEVER },
  cta: { enter: [0.78, 0.84], exit: NEVER },
} satisfies Record<string, Beat>;

type Name = keyof typeof BEATS;

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const arrive = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3));
const walk = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const driveOn = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * (1.6 - 0.6 * x));

const GRAIN = { bright: 0.03, dark: 0.05, tile: 256 };

const grainTile = () => {
  const c = document.createElement("canvas");
  c.width = GRAIN.tile;
  c.height = GRAIN.tile;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(GRAIN.tile, GRAIN.tile);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const bright = Math.random() < 0.5;
    const value = bright ? 255 : 0;
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
    d[i + 3] = Math.round(Math.random() * (bright ? GRAIN.bright : GRAIN.dark) * 255);
  }
  ctx.putImageData(image, 0, 0);
  return c.toDataURL("image/png");
};

const STILE = `
.aurex-arrival {
  --aa-cream: #f9f7f2;
  --aa-bronze: #b5935b;
  --aa-bronze-soft: #c9ad7a;
  --aa-base: #0a0a0a;
  --aa-base-soft: #141414;
  --aa-text-soft: rgba(249, 247, 242, 0.68);
  --aa-serif: "Trajan Pro 3", "Cinzel", ui-serif, Georgia, serif;
  --aa-sans: "Montserrat", ui-sans-serif, system-ui, sans-serif;
  position: relative;
  width: 100%;
  background: var(--aa-base);
  color: var(--aa-cream);
  font-family: var(--aa-sans);
  isolation: isolate;
}
.aurex-arrival *,
.aurex-arrival *::before,
.aurex-arrival *::after { box-sizing: border-box; }

.aurex-arrival .aa-segment {
  position: relative;
  height: 500svh;
  background: var(--aa-base);
  isolation: isolate;
}

.aurex-arrival .aa-frame {
  position: sticky;
  top: 0;
  z-index: 1;
  width: 100%;
  height: 100svh;
  overflow: hidden;
}

.aurex-arrival .aa-film {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform-origin: 50% 48%;
  pointer-events: none;
  user-select: none;
}

.aurex-arrival .aa-veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      to bottom,
      rgba(10, 10, 10, 0.42) 0%,
      rgba(10, 10, 10, 0.22) 18%,
      rgba(10, 10, 10, 0) 38%
    ),
    linear-gradient(
      to top,
      rgba(10, 10, 10, 0.58) 0%,
      rgba(10, 10, 10, 0.28) 22%,
      rgba(10, 10, 10, 0) 48%
    ),
    linear-gradient(
      to right,
      rgba(10, 10, 10, 0.28) 0%,
      rgba(10, 10, 10, 0) 36%
    );
}

.aurex-arrival .aa-dusk {
  position: absolute;
  inset: 0;
  background: #0a0a0a;
  opacity: 0;
  pointer-events: none;
}

.aurex-arrival .aa-grain-track {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}
.aurex-arrival .aa-grain {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  height: 100lvh;
  background-repeat: repeat;
  image-rendering: pixelated;
}

.aurex-arrival .aa-outro {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  height: 52svh;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    rgba(10, 10, 10, 0) 0%,
    rgba(10, 10, 10, 0.08) 18%,
    rgba(10, 10, 10, 0.35) 42%,
    rgba(10, 10, 10, 0.72) 68%,
    rgb(10, 10, 10) 92%,
    rgb(10, 10, 10) 100%
  );
}
.aurex-arrival .aa-outro::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 4px;
  background: var(--aa-base);
}

.aurex-arrival .aa-stage {
  position: absolute;
  inset: 0;
  z-index: 6;
  pointer-events: none;
}
.aurex-arrival .aa-stage > * { position: absolute; }

.aurex-arrival .aa-kicker {
  margin: 0;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--aa-bronze);
}
.aurex-arrival .aa-title {
  margin: 0.4em 0 0;
  font-family: var(--aa-serif);
  font-weight: 400;
  font-size: clamp(36px, 5.8vw, 78px);
  max-width: 18ch;
  line-height: 1.12;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--aa-cream);
}

.aurex-arrival .aa-opening {
  inset-inline: 6vw;
  top: 28svh;
}

.aurex-arrival .aa-note {
  inset-inline: 6vw;
  bottom: 14svh;
  max-width: 34rem;
  margin: 0;
  font-family: var(--aa-sans);
  font-weight: 500;
  font-size: clamp(16px, 1.6vw, 22px);
  line-height: 1.55;
  letter-spacing: 0.02em;
  color: var(--aa-cream);
  text-wrap: balance;
}

.aurex-arrival .aa-close {
  inset-inline: 6vw;
  top: 30svh;
}
.aurex-arrival .aa-close .aa-title {
  max-width: 16ch;
}

.aurex-arrival .aa-cta-wrap {
  margin-top: 2rem;
  pointer-events: auto;
}
.aurex-arrival .aa-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.aurex-arrival .aa-rein {
  display: inline-block;
  animation: aa-rein 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.35s both;
}
.aurex-arrival .aa-title .aa-rein { animation-delay: 0.55s; }
@keyframes aa-rein {
  from { opacity: 0; transform: translate3d(0, 14px, 0); }
  to { opacity: 1; transform: none; }
}

.aurex-arrival [data-aa] { opacity: 0; }

@media (max-width: 820px) {
  .aurex-arrival .aa-segment { height: 300svh; }
  .aurex-arrival .aa-outro { height: 36svh; }
  .aurex-arrival .aa-veil {
    background:
      linear-gradient(
        to bottom,
        rgba(10, 10, 10, 0.46) 0%,
        rgba(10, 10, 10, 0.24) 18%,
        rgba(10, 10, 10, 0) 38%
      ),
      linear-gradient(
        to top,
        rgba(10, 10, 10, 0.72) 0%,
        rgba(10, 10, 10, 0.42) 24%,
        rgba(10, 10, 10, 0) 52%
      ),
      linear-gradient(
        to right,
        rgba(10, 10, 10, 0.3) 0%,
        rgba(10, 10, 10, 0) 36%
      );
  }
  .aurex-arrival .aa-opening { top: 54svh; inset-inline: 7vw; }
  .aurex-arrival .aa-kicker { font-size: 10px; letter-spacing: 0.26em; }
  .aurex-arrival .aa-title {
    font-size: clamp(32px, 9.2vw, 48px);
    max-width: 14ch;
    letter-spacing: 0.07em;
    line-height: 1.2;
  }
  .aurex-arrival .aa-note {
    inset-inline: 7vw;
    bottom: 10svh;
    font-size: clamp(15px, 4.2vw, 18px);
    color: var(--aa-text-soft);
  }
  .aurex-arrival .aa-close { top: 42svh; inset-inline: 7vw; }
  .aurex-arrival .aa-cta-wrap { margin-top: 1.25rem; }
}

@media (prefers-reduced-motion: reduce) {
  .aurex-arrival .aa-segment { height: 100svh; }
  .aurex-arrival .aa-outro { height: 8svh; }
  .aurex-arrival .aa-dusk { opacity: 0.18; }
  .aurex-arrival [data-aa] { opacity: 1; }
  .aurex-arrival .aa-rein { animation: none; }
  .aurex-arrival .aa-stage {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    padding: 0 6vw 14svh;
  }
  .aurex-arrival .aa-stage > * {
    position: static;
    left: auto;
    right: auto;
    top: auto;
    bottom: auto;
    max-width: 36rem;
  }
  .aurex-arrival .aa-note,
  .aurex-arrival .aa-close-word,
  .aurex-arrival .aa-close .aa-cta-wrap { display: none; }
  .aurex-arrival .aa-title { font-size: clamp(40px, 8vw, 80px); }
  .aurex-arrival .aa-cta-wrap { margin-top: 1.75rem; }
}
`;

export function ArrivalHero({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const calm = !!reduce;
  const segment = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const dusk = useRef<HTMLDivElement>(null);
  const grain = useRef<HTMLDivElement>(null);
  const parts = useRef<Partial<Record<Name, HTMLElement | null>>>({});

  const hold = useCallback(
    (name: Name) => (el: HTMLElement | null) => {
      parts.current[name] = el;
    },
    [],
  );

  useEffect(() => {
    const el = grain.current;
    if (!el) return;
    const tile = grainTile();
    if (!tile) return;
    const side = GRAIN.tile / (window.devicePixelRatio || 1);
    el.style.backgroundImage = `url(${tile})`;
    el.style.backgroundSize = `${side}px ${side}px`;
  }, []);

  useEffect(() => {
    if (calm) return;
    const el = segment.current;
    const image = frameBox.current;
    if (!el || !image) return;
    const v = film.current;

    let kicked = false;
    const wake = () => {
      if (kicked || !v) return;
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("muted", "");
      const run = v.play();
      if (!run) return;
      run
        .then(() => {
          kicked = true;
          v.pause();
        })
        .catch(() => {});
    };
    wake();
    window.addEventListener("touchend", wake, { passive: true });
    window.addEventListener("pointerup", wake, { passive: true });

    const last = new WeakMap<HTMLElement, Record<string, string>>();
    const write = (node: HTMLElement, property: string, value: string) => {
      let alt = last.get(node);
      if (!alt) last.set(node, (alt = {}));
      if (alt[property] === value) return;
      alt[property] = value;
      node.style.setProperty(property, value);
    };

    const set = (name: Name, p: number, travel = 18) => {
      const target = parts.current[name];
      if (!target) return;
      const beat = BEATS[name];
      const enter = arrive(clamp((p - beat.enter[0]) / (beat.enter[1] - beat.enter[0])));
      const exit = walk(clamp((p - beat.exit[0]) / (beat.exit[1] - beat.exit[0])));
      const visibility = enter * (1 - exit);
      const blur = (1 - enter) * 2.5 + exit * 1.25;
      write(target, "opacity", visibility.toFixed(3));
      write(
        target,
        "transform",
        `translate3d(0, ${((1 - enter) * travel - exit * 8).toFixed(2)}px, 0)`,
      );
      write(target, "filter", blur < 0.01 ? "none" : `blur(${blur.toFixed(2)}px)`);
      write(target, "visibility", visibility < 0.002 ? "hidden" : "visible");
    };

    let frame = 0;
    let running = false;
    let erst = true;
    let actual = 0;
    let lastZoom = "";
    let zoomActual = 0;
    let lastTime = 0;

    const beat = (current: number) => {
      if (!running) return;
      frame = requestAnimationFrame(beat);
      const dt = lastTime ? Math.min(64, current - lastTime) : 16.7;
      lastTime = current;
      const follow = 1 - Math.pow(1 - 0.12, dt / 16.7);

      const high = image.clientHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < -high * 0.3 || r.top > window.innerHeight * 1.3) return;

      const range = Math.max(1, r.height - high);
      const goal = clamp(-r.top / range);
      if (erst) {
        actual = goal;
        erst = false;
      }
      actual += (goal - actual) * follow;
      if (Math.abs(goal - actual) < 0.0004) actual = goal;
      const p = actual;

      const time = filmTime(p);
      const imageTime = Math.min((Math.floor(time * FRAME_RATE) + 0.5) / FRAME_RATE, HALT);

      if (v) {
        if (v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - imageTime) > 0.03) {
          v.currentTime = imageTime;
        }
        const zoomTarget = clamp((-r.top - FILM_END * range) / ((1 - FILM_END) * range + high));
        zoomActual += (zoomTarget - zoomActual) * follow;
        if (Math.abs(zoomTarget - zoomActual) < 0.0004) zoomActual = zoomTarget;
        const z = driveOn(zoomActual);
        const size = `translate3d(0, ${(-HUB * z).toFixed(2)}px, 0) scale(${(1 + ZOOM * z).toFixed(4)})`;
        if (size !== lastZoom) {
          v.style.transform = size;
          lastZoom = size;
        }
      }

      set("kicker", p, 12);
      set("title", p, 20);
      set("openCta", p, 16);
      set("note", p, 16);
      set("closeKicker", p, 12);
      set("closeTitle", p, 18);
      set("cta", p, 16);

      if (dusk.current) {
        const enter = walk(clamp((p - 0.68) / 0.08));
        write(dusk.current, "opacity", (enter * 0.28).toFixed(3));
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(beat);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const awake = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) start();
        else pause();
      },
      { rootMargin: "35% 0px" },
    );
    awake.observe(el);

    return () => {
      awake.disconnect();
      pause();
      window.removeEventListener("touchend", wake);
      window.removeEventListener("pointerup", wake);
    };
  }, [calm]);

  return (
    <section className="aurex-arrival" aria-label={t(ui.home.heroHeadline, locale)}>
      <style>{STILE}</style>

      <div className="aa-segment" ref={segment}>
        <div className="aa-frame" ref={frameBox}>
          <video
            ref={film}
            className="aa-film"
            poster={POSTER}
            preload={calm ? "none" : "auto"}
            muted
            playsInline
            disablePictureInPicture
            aria-label="A slow dusk approach through a quiet Gulf financial district"
          >
            <source src={FILM} type='video/mp4; codecs="avc1.640032"' />
          </video>

          <div className="aa-veil" aria-hidden />
          <div className="aa-dusk" ref={dusk} aria-hidden />

          <div className="aa-stage">
            <div className="aa-opening">
              <p className="aa-kicker" data-aa ref={hold("kicker")}>
                <span className="aa-rein">{t(ui.home.arrivalKicker, locale)}</span>
              </p>
              <h1 className="aa-title" data-aa ref={hold("title")}>
                <span className="aa-rein">{t(ui.home.heroHeadline, locale)}</span>
              </h1>
              <div className="aa-cta-wrap" data-aa ref={hold("openCta")}>
                <Link
                  to={localePath(locale, "/contact")}
                  className={cn(buttonVariants({ variant: "darkGold", size: "lg" }), "aa-cta")}
                >
                  {t(ui.cta.contact, locale)}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>

            <p className="aa-note" data-aa ref={hold("note")}>
              {t(ui.home.heroSupport, locale)}
            </p>

            <div className="aa-close">
              <div className="aa-close-word">
                <p className="aa-kicker" data-aa ref={hold("closeKicker")}>
                  {t(ui.home.arrivalCloseKicker, locale)}
                </p>
                <h2 className="aa-title" data-aa ref={hold("closeTitle")}>
                  {t(ui.home.contactBandTitle, locale)}
                </h2>
              </div>
              <div className="aa-cta-wrap" data-aa ref={hold("cta")}>
                <Link
                  to={localePath(locale, "/contact")}
                  className={cn(buttonVariants({ variant: "darkGold", size: "lg" }), "aa-cta")}
                >
                  {t(ui.cta.contact, locale)}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="aa-outro" aria-hidden />
      </div>

      <div className="aa-grain-track" aria-hidden>
        <div className="aa-grain" ref={grain} />
      </div>
    </section>
  );
}
