import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as RKeyboardEvent,
  type ReactNode,
} from "react";

import { cn } from "~/lib/utils";

export type AurexFaqItem = { q: string; a: string };

export type AurexFaqProps = {
  title?: [string, string];
  items: AurexFaqItem[];
  email?: string;
  defaultOpen?: number | null;
  className?: string;
};

const POSES = [
  "/images/faq/rest.jpg",
  "/images/faq/look.jpg",
  "/images/faq/wave.jpg",
] as const;

function moodFor(s: { wave: boolean; hover: boolean }) {
  return s.wave ? 2 : s.hover ? 1 : 0;
}

function nextIndex(i: number, key: string, n: number) {
  if (key === "ArrowDown") return (i + 1) % n;
  if (key === "ArrowUp") return (i - 1 + n) % n;
  if (key === "Home") return 0;
  if (key === "End") return n - 1;
  return -1;
}

function splitEmail(text: string, email: string) {
  if (!email || text.indexOf(email) < 0) return [text];
  const out: string[] = [];
  text.split(email).forEach((part, i) => {
    if (i) out.push("@@" + email);
    if (part) out.push(part);
  });
  return out;
}

const STILE = `
.aurex-faq {
  --af-navy: #1a2b48;
  --af-cream: #f9f7f2;
  --af-cream-deep: #efeae1;
  --af-bronze: #b5935b;
  --af-muted: #5c6578;
  --af-border: #ddd4c6;
  --af-serif: "Trajan Pro 3", "Cinzel", ui-serif, Georgia, serif;
  --af-sans: "Montserrat", ui-sans-serif, system-ui, sans-serif;
  position: relative;
  width: 100%;
  isolation: isolate;
  background:
    radial-gradient(ellipse 80% 60% at 18% 20%, rgba(181, 147, 91, 0.12), transparent 55%),
    radial-gradient(ellipse 70% 50% at 88% 80%, rgba(26, 43, 72, 0.08), transparent 50%),
    linear-gradient(180deg, var(--af-cream) 0%, var(--af-cream-deep) 100%);
  color: var(--af-navy);
  font-family: var(--af-sans);
}
.aurex-faq *,
.aurex-faq *::before,
.aurex-faq *::after { box-sizing: border-box; }

.aurex-faq .af-shell {
  margin: 0 auto;
  max-width: 72rem;
  padding: clamp(4rem, 8vw, 7rem) 1.25rem;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;
}

.aurex-faq .af-copy { min-width: 0; }
.aurex-faq .af-kicker {
  margin: 0;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--af-bronze);
}
.aurex-faq .af-title {
  margin: 1.25rem 0 0;
  font-family: var(--af-serif);
  font-weight: 400;
  font-size: clamp(1.75rem, 3.4vw, 2.75rem);
  line-height: 1.2;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--af-navy);
}
.aurex-faq .af-title .af-accent { color: var(--af-bronze); display: block; margin-top: 0.2em; }
.aurex-faq .af-rule {
  width: 2.5rem;
  height: 2px;
  margin-top: 1.5rem;
  background: var(--af-bronze);
}

.aurex-faq .af-mascot-wrap {
  position: relative;
  margin-top: 2.5rem;
  width: min(100%, 17rem);
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 2px;
  background: var(--af-cream-deep);
  box-shadow: 0 24px 48px -28px rgba(26, 43, 72, 0.35);
}
.aurex-faq .af-mascot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  opacity: 0;
  transition: opacity 0.35s ease;
  user-select: none;
  -webkit-user-drag: none;
}
.aurex-faq .af-mascot.is-on { opacity: 1; }
.aurex-faq .af-bob {
  position: absolute;
  inset: 0;
  transform-origin: 50% 100%;
}
.aurex-faq .af-bob[data-b="a"] { animation: af-boing-a 0.42s cubic-bezier(0.3, 0.7, 0.4, 1); }
.aurex-faq .af-bob[data-b="b"] { animation: af-boing-b 0.42s cubic-bezier(0.3, 0.7, 0.4, 1); }
@keyframes af-boing-a {
  0% { transform: scale(1, 1); }
  35% { transform: scale(1.01, 0.985); }
  70% { transform: scale(0.997, 1.004); }
  100% { transform: scale(1, 1); }
}
@keyframes af-boing-b {
  0% { transform: scale(1, 1); }
  35% { transform: scale(1.01, 0.985); }
  70% { transform: scale(0.997, 1.004); }
  100% { transform: scale(1, 1); }
}

.aurex-faq .af-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  min-width: 0;
}
.aurex-faq .af-item {
  border: 1px solid var(--af-border);
  border-radius: 2px;
  background: rgba(253, 251, 247, 0.92);
  overflow: hidden;
  transition: border-color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease;
}
.aurex-faq .af-item:hover { border-color: color-mix(in srgb, var(--af-bronze) 45%, var(--af-border)); }
.aurex-faq .af-item.is-open {
  border-color: color-mix(in srgb, var(--af-bronze) 55%, var(--af-border));
  background: #fdfbf7;
  box-shadow: 0 12px 28px -20px rgba(26, 43, 72, 0.35);
}
.aurex-faq .af-q {
  all: unset;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 1rem minmax(0, 1fr);
  align-items: start;
  column-gap: 0.9rem;
  width: 100%;
  padding: 1rem 1.15rem;
  cursor: pointer;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--af-navy);
  letter-spacing: 0.01em;
}
.aurex-faq .af-q:focus-visible {
  outline: 1px solid var(--af-bronze);
  outline-offset: -2px;
}
.aurex-faq .af-pm {
  position: relative;
  width: 0.75rem;
  height: 0.75rem;
  margin-top: 0.35rem;
  justify-self: center;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.aurex-faq .af-pm::before,
.aurex-faq .af-pm::after {
  content: "";
  position: absolute;
  left: 0;
  top: 0.3rem;
  width: 0.75rem;
  height: 1.5px;
  border-radius: 1px;
  background: var(--af-navy);
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease;
}
.aurex-faq .af-pm::after { transform: rotate(90deg); }
.aurex-faq .af-item.is-open .af-pm { transform: rotate(180deg); }
.aurex-faq .af-item.is-open .af-pm::after { transform: rotate(0deg); }
.aurex-faq .af-item.is-open .af-pm::before,
.aurex-faq .af-item.is-open .af-pm::after { background: var(--af-bronze); }
.aurex-faq .af-item.is-open .af-qt { color: var(--af-bronze); }

.aurex-faq .af-a {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.65s cubic-bezier(0.6, 0, 0.2, 1);
}
.aurex-faq .af-item.is-open .af-a { grid-template-rows: 1fr; }
.aurex-faq .af-ai { min-height: 0; overflow: hidden; }
.aurex-faq .af-at {
  margin: 0;
  padding: 0 1.15rem 1.1rem 2.85rem;
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--af-muted);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 0.3s ease, transform 0.4s ease;
}
.aurex-faq .af-item.is-open .af-at {
  opacity: 1;
  transform: none;
  transition: opacity 0.45s ease 0.2s, transform 0.55s ease 0.2s;
}
.aurex-faq .af-at a {
  color: var(--af-bronze);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.aurex-faq .af-at a:focus-visible {
  outline: 1px solid var(--af-bronze);
  outline-offset: 2px;
}

@media (max-width: 900px) {
  .aurex-faq .af-shell {
    grid-template-columns: 1fr;
    padding-top: 3.5rem;
    padding-bottom: 3.5rem;
  }
  .aurex-faq .af-mascot-wrap {
    width: min(100%, 14rem);
    margin-top: 1.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .aurex-faq .af-bob,
  .aurex-faq .af-item,
  .aurex-faq .af-a,
  .aurex-faq .af-at,
  .aurex-faq .af-pm,
  .aurex-faq .af-mascot {
    transition: none !important;
    animation: none !important;
  }
}
`;

export function AurexFaq({
  title = ["Good questions,", "clear answers"],
  items,
  email = "hello@aurexadvisors.com",
  defaultOpen = null,
  className,
}: AurexFaqProps) {
  const uid = useId().replace(/:/g, "");
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const [hover, setHover] = useState(false);
  const [wave, setWave] = useState(false);
  const [bump, setBump] = useState(0);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const waveTimer = useRef(0);
  const mood = moodFor({ wave, hover });
  const lastMood = useRef(mood);

  useEffect(() => {
    if (lastMood.current !== mood) {
      lastMood.current = mood;
      setBump((b) => b + 1);
    }
  }, [mood]);

  const waveFor = (ms: number) => {
    window.clearTimeout(waveTimer.current);
    setWave(true);
    waveTimer.current = window.setTimeout(() => setWave(false), ms);
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => waveFor(1400), reduce ? 200 : 900);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(waveTimer.current);
    };
  }, []);

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    setOpen(next);
    if (next !== null) waveFor(1200);
  };

  const onKey = (e: RKeyboardEvent, i: number) => {
    const j = nextIndex(i, e.key, items.length);
    if (j < 0) return;
    e.preventDefault();
    btnRefs.current[j]?.focus();
  };

  const answer = (text: string): ReactNode[] =>
    splitEmail(text, email).map((part, k) =>
      part.startsWith("@@") ? (
        <a key={k} href={"mailto:" + email}>
          {email}
        </a>
      ) : (
        <span key={k}>{part}</span>
      ),
    );

  return (
    <section
      className={cn("aurex-faq", className)}
      aria-labelledby={`af-title-${uid}`}
    >
      <style>{STILE}</style>
      <div className="af-shell">
        <div className="af-copy">
          <p className="af-kicker">FAQ</p>
          <h2 id={`af-title-${uid}`} className="af-title">
            <span>{title[0]}</span>
            <span className="af-accent">{title[1]}</span>
          </h2>
          <div className="af-rule" aria-hidden />

          <div className="af-mascot-wrap" aria-hidden>
            <div
              className="af-bob"
              data-b={bump ? (bump % 2 ? "a" : "b") : undefined}
            >
              {POSES.map((src, i) => (
                <img
                  key={src}
                  className={cn("af-mascot", mood === i && "is-on")}
                  src={src}
                  alt=""
                  width={720}
                  height={960}
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>

        <ul
          className="af-list"
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setHover(false);
            }
          }}
        >
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.q} className={cn("af-item", isOpen && "is-open")}>
                <button
                  ref={(el) => {
                    btnRefs.current[i] = el;
                  }}
                  type="button"
                  className="af-q"
                  id={`af-q-${uid}-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`af-a-${uid}-${i}`}
                  onClick={() => toggle(i)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="af-pm" aria-hidden />
                  <span className="af-qt">{it.q}</span>
                </button>
                <div
                  className="af-a"
                  id={`af-a-${uid}-${i}`}
                  role="region"
                  aria-labelledby={`af-q-${uid}-${i}`}
                  ref={(el) => {
                    if (el) el.inert = !isOpen;
                  }}
                >
                  <div className="af-ai">
                    <p className="af-at">{answer(it.a)}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
