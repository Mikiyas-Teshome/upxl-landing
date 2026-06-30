---
name: upxl-landing-design
description: Designs and implements the UPXL marketing landing page with cinematic dark SaaS aesthetics. Use when building landing page sections, hero animations, waitlist UI, design tokens, Framer Motion scroll effects, glass cards, or translating sections to Next.js. Covers UPXL product messaging, vetting score visuals, and Upwork freelancer positioning.
---

# UPXL Landing Page Design

## Quick Start

Before designing or coding any landing page UI:

1. Read [design-system.md](design-system.md) — **v2 canonical** (Hero + StatsBar reference)
2. Import from `@/lib/design-system` for tokens, classes, motion variants, effects
3. Use `ScrollReveal` / `ScrollStagger` for section animations
4. Skim [sections-blueprint.md](sections-blueprint.md) for page structure
5. Skim [product-context.md](product-context.md) for copy

## Design Philosophy

**Award-winning bar:** Cinematic black hero → glass futuristic sections. Not generic SaaS.

- **Hero:** Video background, Inter uppercase type, white CTAs, animated module marquee
- **Sections:** Glass cards, green ambient glow, dot grid masks, scroll-trigger reveals
- **Signal:** Primary green `#15803D` (LOCKED) = brand / GO / success
- **Motion:** Blur→sharp scroll reveals, stagger grids, line draws, counter glow pulses
- **Credibility:** Real Upwork stats (8% win rate, 12:1 ratio, +35% reply lift)

## Implementation Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 App Router |
| Styling | Tailwind CSS 4 + `@/lib/design-system` presets |
| Motion | Framer Motion + `ScrollReveal` primitives |
| Fonts | Inter (hero/sections), Outfit (body), JetBrains Mono (labels) |

## Design System Files

```
lib/design-system/
  tokens.ts    classes.ts    motion.ts    effects.ts
components/motion/ScrollReveal.tsx
components/ui/CtaLink.tsx
components/landing/layout/TrustStrip.tsx
```

## Section Build Order

```
- [x] Hero — video bg, CTAs, module marquee
- [x] Stats — glass cards, scroll stagger, section header
- [ ] Problem — pain list + metrics glass card
- [ ] Features — 3×3 glass grid with stagger
- [ ] How It Works — timeline with line draw
- [ ] Testimonials — marquee
- [ ] Vetting Score — ring + breakdown
- [ ] Final CTA — waitlist
- [ ] Footer
```

## Motion Guidelines

| Element | Component | Technique |
|---------|-----------|-----------|
| Section header | `ScrollReveal` + `scrollFadeUp` | blur + y on scroll |
| Card grid | `ScrollStagger` + `ScrollStaggerItem` | stagger scale + blur |
| Stat numbers | `AnimatedCounter` | count up + neon glow |
| Eyebrow lines | `ScrollReveal` + `lineDrawX` | scaleX draw |
| Hero load | `fadeUpVariants` | animate on mount |
| Marquee | CSS `animate-marquee` | module strip |

Always gate behind `useReducedMotion()`.

## Copy Voice

- **Headlines:** Short, uppercase, outcome-first ("STOP GUESSING. START WINNING ON UPWORK.")
- **Section titles:** Bold statement + muted second line
- **Body:** Explain the system, not the tech stack
- **CTAs:** "Get Early Access" / "Join Waitlist" — uppercase, tight tracking

## Quality Gate

- [ ] Matches design-system v2 (glass cards, Inter headlines, scroll motion)
- [ ] Primary `#15803D` unchanged
- [ ] Reduced motion fallback works
- [ ] Container max-w `[1180px]` aligned with nav
- [ ] Verified stats only — no invented numbers

## Additional Resources

- [design-system.md](design-system.md) — full v2 reference
- [product-context.md](product-context.md) — features, pain points
- [sections-blueprint.md](sections-blueprint.md) — per-section specs
