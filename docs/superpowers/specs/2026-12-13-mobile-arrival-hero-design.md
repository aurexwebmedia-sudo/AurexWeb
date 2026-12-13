# Mobile Arrival Hero — Design

Date: 2026-12-13  
Status: Approved

## Goal

Improve the mobile Arrival Hero for type/layout and scroll length: keep the cinematic film scrub, shorten thumb travel, and place opening type in the lower third so the film subject stays clear.

## Constraints (agreed)

- Problems to fix: mobile type/layout and scroll/motion
- Scroll: keep cinematic scrub; shorten (not static, not 1–2 screens only)
- Title placement: lower third
- Approach: tune-in-place (CSS + light beat compression if needed)
- Desktop unchanged
- No copy changes

## Scope

**In**

- `app/components/home/ArrivalHero.tsx` — mobile `@media (max-width: 820px)` styles
- Optional: mobile-only beat window compression via `matchMedia` if CSS height change alone makes copy linger or rush

**Out**

- Desktop layout / segment height
- Dual scroll maps or remapped film curves as a first pass
- Mobile “chapter” / stacked alternate layout
- Film `object-position` / crop changes
- New components, copy, or i18n strings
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

- Slightly tighter title `letter-spacing` / `line-height` so the headline wraps in 2–3 lines
- Kicker may use ~`10px` size on very narrow widths if tracking feels loud (keep bronze overline role)
- Note uses softer cream (`--aa-text-soft` or ~0.85 opacity) so it does not compete with the title
- Close title shares the mobile title scale; CTA stays `lg` / thumb-friendly

## Legibility

Strengthen the mobile veil slightly in the lower band under the opening title (more black in the bottom gradient stop). Film remains visible; type stays crisp.

## Motion

- Keep beat order: open (kicker + title) → note → close (kicker + title + CTA)
- Prefer CSS-only first (shorter segment)
- If copy timing feels wrong at `300svh`, compress mobile enter/exit windows proportionally with a `matchMedia("(max-width: 820px)")` branch — do not remake the film travel curve in v1

## Files

- `app/components/home/ArrivalHero.tsx` (primary)
- This spec: `docs/superpowers/specs/2026-12-13-mobile-arrival-hero-design.md`

## Success criteria

- On a typical phone viewport (~390×844), opening title sits in the lower third without covering the main film subject
- Title is readable and not billboard-large; note is secondary
- Full arrival scrub needs less thumb travel than today (~35% shorter segment)
- Desktop visual and motion unchanged
- `prefers-reduced-motion` path still works

## Non-goals / follow-ups

- Film framing tweaks and dual scroll maps only if this pass still feels wrong after device check
