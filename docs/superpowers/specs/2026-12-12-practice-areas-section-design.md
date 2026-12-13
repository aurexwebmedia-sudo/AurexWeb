# Practice Areas Section — Design

Date: 2026-12-12  
Status: Implemented

## Goal

Improve the homepage Practice Areas section: reliable on-theme imagery, clearer card content, and visual alignment with the Firm section — without changing the 4 tall portrait card layout.

## Scope

**In**

- Homepage `PracticeAreasSection` polish (header, card chrome, summary + view cue)
- Local practice-area images under `public/images/practice/`
- Content image path + alt updates in `practice-areas.ts` (shared with services index/detail)

**Out**

- Advisory Capabilities section
- New practice areas / slug changes
- Copy rewrites (titles, labels, summaries, bodies stay)
- Arabic copy expansion
- Nav / routing changes

## Layout

- Retain 4-up tall portrait grid: `sm:grid-cols-2` / `lg:grid-cols-4`, `aspect-[3/5]`, `max-w-6xl`
- Section header mirrors Firm: display title, subtitle right-aligned on desktop, full-width gold hairline
- Each card remains a single link to `/{locale}/services/{slug}`

### Card anatomy

1. **Image** — full-bleed, muted/grayscale on homepage; soft scale on hover  
2. **Overlay** — navy gradient (stronger at bottom for summary readability)  
3. **Top** — gold overline (`label`) + cream title (`title`)  
4. **Bottom** — existing `summary` text + subtle arrow / “View” affordance  
5. **Hover** — image scale + light gold accent; no borders, shadows, or card chrome

## Imagery

| Slug | Source | Brief |
|------|--------|--------|
| `transactions` | Curated photography (local) | Institutional architecture / deal atmosphere |
| `capital` | Curated photography (local) | Gulf / financial-district capital feel |
| `governance` | Generated (local) | Structured light, quiet formal geometry — counsel & continuity |
| `digital-assets` | Generated (local) | Abstract institutional lattice — not neon crypto cliché |

- Paths: `/images/practice/{slug}.jpg` (or `.webp` if generated format requires)
- Services index and detail pages consume the same `practiceAreas[].image` fields automatically
- Detail pages may show less muted treatment than the homepage grid

## Content & i18n

- Reuse existing `summary` strings on homepage cards
- Add UI string for view cue if needed (e.g. `ui.cta.readMore` or a dedicated short label) — English + Arabic in `ui.ts` when adding new chrome
- No changes to practice area titles, labels, bodies, or slugs

## Files

| File | Change |
|------|--------|
| `app/components/home/PracticeAreasSection.tsx` | Header + card layout polish |
| `app/lib/content/practice-areas.ts` | Local image paths + alts |
| `app/lib/i18n/ui.ts` | Optional view-cue string |
| `public/images/practice/*` | Four local assets |
| Services routes | No structural change; pick up images via content |

## Success criteria

- All four homepage cards show a visible, on-theme local image
- Images clearly relate to each card’s heading
- Cards show summary + clear affordance that they link through
- Section header feels consistent with Firm
- Typecheck passes; no broken remote Unsplash dependency for these four images
