# Aurex Advisors — Design System

Source of truth from brand mockups (overrides generic fintech blue recommendations).

## Style
Editorial institutional / exaggerated minimalism. Dark `#0A0A0A` pages, cream type, bronze accents. Hero and footer share the same dark field.

## Colors
| Role | Hex | Token |
|------|-----|-------|
| Background | `#0A0A0A` | `--background`, `--color-surface-dark` |
| Cream (type) | `#F9F7F2` | `--foreground`, `--color-stone` |
| Navy (admin / contrast) | `#1A2B48` | `--color-navy` on admin; marketing remaps navy/ink to cream |
| Bronze / gold | `#B5935B` | `--color-gold` |
| Deep bronze | `#8F7344` | `--color-gold-deep` |
| Muted text | cream 62% | `--muted-foreground` on public pages |
| Card / elevated | `#141414` | `--card`, `--color-surface-dark-elevated` |
| Dark surface | `#0A0A0A` | `--color-surface-dark` |
| Soft rule | `#2A2A2A` | `--border` on public pages |

## Typography
- **H1 / wordmarks / formal titles:** Trajan Pro 3 (all caps, generous tracking). Cinzel is the temporary web fallback until licensed Trajan files are in `public/fonts/`.
- **H2 / subheads / body / captions / UI:** Montserrat — SemiBold/Bold for headers & CTAs, Regular for long-form.
- Overlines: Montserrat uppercase, wide tracking, bronze
- Body line-height: ~1.65
- Do not use Trajan for body copy or dense interfaces.

## Layout
- Max width: `max-w-6xl`
- Section padding: `py-20 md:py-28`
- Headings stand without decorative rules or hairlines
- No startup card grids in hero; practice areas may use image panels
- Mobile: stack columns; 5-col principles → 1/2 col

## Motion
- Reveal below-fold only; respect `prefers-reduced-motion`
- Hover: 150–250ms color/opacity

## Anti-patterns
- No Inter/Roboto/Arial
- No purple gradients
- No emoji icons
- No stat counters in first viewport
