---
name: upxl-landing-design
description: Designs and implements the UPXL Fable marketing landing page with dark/light theme, glass aesthetic, waitlist flow, product showcase carousels, and admin dashboard styling. Use when building Fable sections, fable.css tokens, waitlist modal, showcase sync, internal admin UI, copy from lib/fable/content.ts, or translating docs/index.html to Next.js.
---

# UPXL Fable Landing Design

## Quick Start

1. Read [design-system.md](design-system.md) — Fable CSS tokens + component patterns
2. Read [sections-blueprint.md](sections-blueprint.md) — page structure and section map
3. Skim [product-context.md](product-context.md) — copy voice and verified stats
4. For waitlist/admin/backend work, read [backend.md](backend.md)

## Design Philosophy

**Fable aesthetic:** Dark-first glass SaaS with lime/green accents. Light theme fully supported. Not generic purple-gradient templates or old v2 cinematic (Inter/Outfit) stack.

- **Typography:** Bricolage Grotesque headlines, Instrument Sans body, JetBrains Mono labels
- **Surfaces:** Glass gradients, subtle noise, green orb glows, browser-frame mockups
- **Motion:** `Reveal` scroll animations; showcase carousels per feature
- **Theme:** `data-theme` on `<html>`, CSS variables in `styles/fable.css`

## Implementation Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 App Router |
| Landing styles | `styles/fable.css` (CSS variables, not Tailwind presets) |
| Admin styles | `styles/internal.css` (`--internal-*` vars) |
| Motion | Framer Motion via `components/fable/Reveal.tsx` |
| Copy/data | `lib/fable/content.ts` |
| Showcase | `scripts/sync-showcase.mjs` → `lib/fable/showcase.generated.ts` |

## Key Paths

```
components/fable/          # FableNav, FableHero, FableProductShowcase, etc.
components/waitlist/       # WaitlistProvider, WaitlistModal
components/internal/       # admin dashboard
styles/fable.css           # theme tokens
lib/fable/content.ts       # STATS, FEATURES, WAITLIST copy
docs/index.html            # HTML reference
```

## Section Order (live)

Nav → Hero + mockup → Stats → Features → Product showcase → How it works → Before/After → Final CTA → Footer

## Waitlist Rules

- Two-step: email first (persisted), optional profile modal
- Sources: `hero` | `cta` | `nav`
- Offer copy: `WAITLIST.offer` — first 500 get 6 months free
- **No public member count** on landing (internal dashboard only)

## Quality Gate

- [ ] Uses `fable-*` classes and CSS variables (not hardcoded hex)
- [ ] Copy from `lib/fable/content.ts`, verified stats only
- [ ] Light + dark theme both readable (including native selects)
- [ ] Waitlist inside `WaitlistProvider`; honeypot on forms
- [ ] New showcase images synced via `npm run showcase:sync`

## Additional Resources

- [design-system.md](design-system.md) — tokens, typography, forms, modals
- [sections-blueprint.md](sections-blueprint.md) — per-section specs
- [product-context.md](product-context.md) — modules, pain points, copy
- [backend.md](backend.md) — Prisma, auth, API routes, export
