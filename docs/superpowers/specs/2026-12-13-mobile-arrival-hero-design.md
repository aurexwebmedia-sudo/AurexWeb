# Mobile Arrival Hero — Design

Date: 2026-12-13  
Status: Approved

## Goal

Improve the mobile Arrival Hero for type/layout, fonts, and scroll length: keep the cinematic film scrub, shorten thumb travel, place opening type in the lower third, and make display type read as Aurex on phones (Trajan when available; tighter Cinzel metrics until then).

## Constraints (agreed)

- Problems to fix: mobile type/layout, fonts, and scroll/motion
- Scroll: keep cinematic scrub; shorten (not static, not 1–2 screens only)
- Title placement: lower third
- Fonts: install Trajan Pro 3 if licensed files are provided; also refine mobile scale/tracking for Cinzel fallback
- Approach: tune-in-place (CSS + light beat compression if needed)
- Desktop layout/motion unchanged (Trajan install benefits desktop too when files land)
- No copy changes

## Scope

**In**

- `app/components/home/ArrivalHero.tsx` — mobile `@media (max-width: 820px)` styles + display-type metric tweaks
- `public/fonts/` — add licensed Trajan Pro 3 web files when the user supplies them (`TrajanPro3-Regular.woff2` required; `.woff` optional). Existing `@font-face` in `app/app.css` already points here.
- Optional: mobile-only beat window compression via `matchMedia` if CSS height change alone makes copy linger or rush

**Out**

- Desktop segment height / scrub length
- Dual scroll maps or remapped film curves as a first pass
- Mobile “chapter” / stacked alternate layout
- Film `object-position` / crop changes
- New components, copy, or i18n strings
- Buying/licensing Trajan (user provides files)
- Reduced-motion path changes (already a static stack)

## Layout & type (max-width: 820px)

| Token | Current | Target |
|-------|---------|--------|
| `.aa-segment` height | `460svh` | `300svh` |
| `.aa-outro` height | `42svh` | `36svh` |
| `.aa-opening` top | `46svh` | `54svh` |
| `.aa-title` size | `clamp(40px, 12vw, 72px)` | `clamp(32px, 9.2vw, 48px)` |
| `.aa-title` max-width | `none` | `14ch` |
| `.aa-note` size | `22px` | `clamp(15px, 4.2vw, 18px)` |
| `.aa-note` bottom | `12svh` | `10svh` |
| `.aa-close` top | `36svh` | `42svh` |

Also on mobile:

- Tighter title `letter-spacing` / `line-height` so the headline wraps in 2–3 lines (see Fonts)
- Kicker may use ~`10px` size on very narrow widths if tracking feels loud (keep bronze overline role)
- Note uses softer cream (`--aa-text-soft` or ~0.85 opacity) so it does not compete with the title
- Close title shares the mobile title scale; CTA stays `lg` / thumb-friendly

## Fonts

### Current state

| Role | Stack | Mobile reality |
|------|--------|----------------|
| Titles (`.aa-title`) | `"Trajan Pro 3", "Cinzel", …` | Cinzel — `public/fonts/` has no Trajan files |
| Kicker / note / CTA | Montserrat | OK via `@fontsource` |

Titles use Trajan-oriented settings (`uppercase`, `letter-spacing: 0.12em`) on Cinzel, which reads wide and soft on phones.

### Trajan install (when files provided)

1. Place `TrajanPro3-Regular.woff2` (and optional `.woff`) in `public/fonts/`
2. Keep existing `@font-face` in `app/app.css` (already wired)
3. Verify hero titles resolve to Trajan on mobile Safari/Chrome (no flash to Georgia)

If files are not provided in this pass, skip install and rely on Cinzel metric refinements below.

### Mobile display metrics (Cinzel interim + Trajan polish)

In `@media (max-width: 820px)` for `.aa-title` (opening + close):

- Size: `clamp(32px, 9.2vw, 48px)` (from table above)
- `letter-spacing`: reduce from `0.12em` toward **`0.06em`–`0.08em`** on mobile so Cinzel does not look sparse; Trajan still reads formal at this range
- `line-height`: ~**`1.18`–`1.22`** (from `1.12`) so multi-line Trajan/Cinzel wraps cleanly on ~390px widths
- `max-width: 14ch` to force intentional line breaks for “Discretion. Judgement. Access.”
- Keep `font-weight: 400`; do not bold display faces
- Arabic locale: same stack; if glyphs fall back, accept system serif for missing covers — no new Arabic display font in this pass

Montserrat kicker/note: keep; only size/opacity tweaks from the layout table.

## Legibility

Strengthen the mobile veil slightly in the lower band under the opening title (more black in the bottom gradient stop). Film remains visible; type stays crisp.

## Motion

- Keep beat order: open (kicker + title) → note → close (kicker + title + CTA)
- Prefer CSS-only first (shorter segment)
- If copy timing feels wrong at `300svh`, compress mobile enter/exit windows proportionally with a `matchMedia("(max-width: 820px)")` branch — do not remake the film travel curve in v1

## Files

- `app/components/home/ArrivalHero.tsx` (primary)
- `public/fonts/TrajanPro3-Regular.woff2` (+ optional `.woff`) when supplied
- `app/app.css` only if `@font-face` needs a path/format tweak after install
- This spec: `docs/superpowers/specs/2026-12-13-mobile-arrival-hero-design.md`

## Success criteria

- On a typical phone viewport (~390×844), opening title sits in the lower third without covering the main film subject
- Title is readable and not billboard-large; note is secondary
- Display type feels institutional on mobile: Trajan if installed, otherwise Cinzel with tighter tracking/line-height (not sparse 0.12em billboard)
- Full arrival scrub needs less thumb travel than today (~35% shorter segment)
- Desktop scrub/layout unchanged; Trajan install may improve desktop titles when files land
- `prefers-reduced-motion` path still works

## Non-goals / follow-ups

- Film framing tweaks and dual scroll maps only if this pass still feels wrong after device check
- Dedicated Arabic display font pairing if Trajan/Cinzel coverage is weak
