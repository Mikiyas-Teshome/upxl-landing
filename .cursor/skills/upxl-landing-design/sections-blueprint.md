# Fable Landing Sections Blueprint

Maps `docs/index.html` → `components/fable/`. Build order top-to-bottom.

---

## Global Shell

**`app/layout.tsx`:** fonts (`lib/fonts.ts`), `ThemeProvider`, `fable.css`, theme init script on `<html>`

**`FableLandingPage.tsx`:** wraps in `WaitlistProvider`, renders `.fable-page`

---

## 1. Nav — `FableNav.tsx`

- Logo, anchor links from `NAV_LINKS` in `content.ts`
- `ThemeToggle` + waitlist CTA → `openWaitlist("nav")` (not just `#waitlist`)
- Scroll state: `.fable-nav.scrolled`

---

## 2. Hero — `FableHero.tsx` + `HeroMockup.tsx`

- Badge, headline, subcopy, `WaitlistForm` (`source="hero"`)
- Right: animated dashboard mockup (gauge, metrics, radar)
- Waitlist note uses `WAITLIST.offer` — no member count

---

## 3. Stats — `FableStats.tsx`

- 4 stats from `STATS` in `content.ts`
- Animated counters on scroll
- Verified numbers only (8% win rate, 12:1, $2.25 connects, +35% reply lift)

---

## 4. Features — `FableFeatures.tsx`

- 6 modules from `FEATURES` in `content.ts`
- `FeatureCard` + `FeatureIcon` grid
- Anchor: `#features`

---

## 5. Product Showcase — `FableProductShowcase.tsx`

- Tab per feature from `SHOWCASE_FEATURES` (generated)
- `ShowcaseCarousel` — animated slides per feature
- Anchor: `#product`
- Add images → `scripts/sync-showcase.mjs` → `npm run showcase:sync`

---

## 6. How It Works — `FableHowItWorks.tsx`

- Flow steps from `FLOW_STEPS` in `content.ts`
- Numbered nodes + connecting line
- Anchor: `#how`

---

## 7. Before/After — `FableBeforeAfter.tsx`

- Pain vs results comparison columns
- Anchor: `#results`

---

## 8. Final CTA — `FableFinalCta.tsx`

- `WaitlistForm` with `source="cta"`
- Offer chips from `WAITLIST` copy
- Anchor: `#waitlist`

---

## 9. Footer — `FableFooter.tsx`

- Logo, tagline, minimal links

---

## Waitlist Flow

```
WaitlistForm (hero/cta) ──POST──► /api/waitlist
       │                              │
       └── opens ──► WaitlistModal (profile step)
                              │
                    PATCH /api/waitlist/profile
```

Nav CTA opens `WaitlistModal` email step via `openWaitlist("nav")`.

Profile fields (all optional): name, niche, earnings, pain, referral, Upwork URL.

---

## Page Flow

```
FableNav
  ↓
FableHero (mockup)
  ↓
FableStats
  ↓
FableFeatures (#features)
  ↓
FableProductShowcase (#product)
  ↓
FableHowItWorks (#how)
  ↓
FableBeforeAfter (#results)
  ↓
FableFinalCta (#waitlist)
  ↓
FableFooter
```

---

## Legacy Routes (do not extend)

- `/presentation` — `components/presentation/`
- `components/landing/` — old v2 cinematic landing
- `docs/UPXL_Landing.html` — superseded by `docs/index.html`

---

## Admin (separate from landing page)

`/internal` — stats grid, filterable signups table, CSV export, theme toggle in header.

See [backend.md](backend.md).
