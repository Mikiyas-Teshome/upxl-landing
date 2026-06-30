# UPXL Design System v2

**Canonical live reference:** Hero + StatsBar (`components/landing/`)

**Primary color is locked:** `#15803D` — never change without product approval.

---

## Aesthetic Direction

**Cinematic dark SaaS** — premium, minimal, futuristic. Not generic purple-gradient templates.

| Layer | Treatment |
|-------|-----------|
| Hero | Pure black + video bg, Inter uppercase headlines, white CTAs |
| Sections | `#07090F` bg, glass cards, green ambient glow, dot grid masks |
| Motion | Scroll-triggered blur→sharp reveals, stagger cards, line draws, counter glow |
| Accent | Primary green for eyebrows, glows, hover borders — neon `#4ADE80` for highlights |

---

## Code Entry Points

```
lib/design-system/
  tokens.ts      — colors, typography, layout, motion timing
  classes.ts     — Tailwind class presets (copy into components)
  motion.ts      — Framer Motion variants (scroll + load)
  effects.ts     — gradients, shadows, glass values
  index.ts       — barrel export

components/motion/
  ScrollReveal.tsx    — scroll-triggered wrapper + stagger
  AnimatedCounter.tsx — stat numbers with glow finish
```

**Import pattern:**
```tsx
import { glassCard, scrollFadeUp, gradients } from "@/lib/design-system";
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from "@/components/motion/ScrollReveal";
```

---

## Color Tokens

```typescript
primary: "#15803D"        // LOCKED
primaryHover: "#16a34a"
neon: "#4ade80"           // highlights, counter glow
heroBg: "#000000"
heroMuted: "#a3a3a3"
bg: "#07090f"             // content sections
star: "#f5c542"           // ratings
```

Tailwind: `bg-primary`, `text-neon`, `text-hero-muted`, `bg-hero-bg`, `fill-star`

---

## Typography

| Role | Font | Classes |
|------|------|---------|
| Hero / Nav / Sections | Inter (`font-hero`) | uppercase headlines, 14px nav |
| Body copy | Outfit (`font-body`) | paragraphs in content sections |
| Eyebrows / code | JetBrains Mono (`font-mono`) | tags, indices |
| Display accents | Syne (`font-display`) | optional stat emphasis |

**Hero H1:** `heroHeadline` — clamp 38–68px, semibold, uppercase, white  
**Section H2:** `sectionTitle` — major sections only (Problem, Features)  
**Subsection:** `subsectionEyebrow` + `subsectionHeader` — compact bands (Stats) — eyebrow only, left-aligned, tight padding

---

## Buttons

| Variant | Use | Class preset |
|---------|-----|--------------|
| `solid` | Hero primary CTA | `ctaSolid` — white bg, black text |
| `outline` | Hero secondary | `ctaOutline` — white border |
| `outlineCompact` | Nav CTA | `ctaOutlineCompact` |
| `primary` | In-section CTAs | `ctaPrimary` — green bg |

Use `<CtaLink variant="solid|outline|primary" />` from `components/ui/CtaLink.tsx`

---

## Glass Cards (Futuristic)

```tsx
<article className={glassCard}>
  <div className={glassCardShine} aria-hidden />
  {/* content */}
</article>
```

- `rounded-2xl`, `bg-white/[0.02]`, `border-white/[0.08]`, `backdrop-blur-md`
- Hover: green border tint + deep shadow
- Optional: index label (`statIndex`), bottom progress line on scroll

---

## Scroll Motion System

**Always use `useReducedMotion()` — static fallbacks required.**

| Variant | Effect | Use |
|---------|--------|-----|
| `fadeUpVariants` | fade + y (load) | Hero on mount |
| `scrollFadeUp` | fade + y + blur | Section headers |
| `scrollScaleIn` | fade + scale | Single cards |
| `scrollStaggerContainer` + `scrollStaggerItem` | stagger grid | Stat cards, feature grids |
| `lineDrawX` | scaleX 0→1 | Eyebrow lines, dividers |

**Viewport default:** `{ once: true, margin: "-12%", amount: 0.25 }`

```tsx
<ScrollReveal variants={scrollFadeUp}>
  <h2 className={sectionTitle}>...</h2>
</ScrollReveal>

<ScrollStagger className="grid ...">
  {items.map(item => (
    <ScrollStaggerItem key={item.id}>
      <article className={glassCard}>...</article>
    </ScrollStaggerItem>
  ))}
</ScrollStagger>
```

---

## Background Effects

From `effects.ts`:

- `gradients.sectionGlow` — radial green at section top
- `gradients.dotGrid` — subtle dot pattern (mask with radial ellipse)
- `gradients.heroFadeBottom` — hero→section transition
- `shadows.cardHover` — glass card hover depth

---

## Section Blueprint (Updated)

| # | Section | Design notes |
|---|---------|--------------|
| 1 | Hero | Video bg, centered uppercase copy, dual CTAs, module marquee |
| 2 | Stats | Subsection band: eyebrow only, glass cards, scroll stagger |
| 3 | Problem | `sectionTitle` + pain list + metrics glass card |
| 4 | Features | 3×3 glass grid, stagger, hover glow |
| 5 | How It Works | Numbered steps, line draw timeline |
| 6 | Testimonials | Marquee (existing) |
| 7 | Vetting Demo | Ring animation + glass breakdown |
| 8 | Final CTA | White/green CTA, waitlist form |
| 9 | Footer | Logo + minimal copy |

---

## Quality Checklist

- [ ] Uses `font-hero` + uppercase for section headlines
- [ ] Scroll animations via `ScrollReveal` / `ScrollStagger`
- [ ] Glass cards for data/feature modules
- [ ] Primary `#15803D` unchanged
- [ ] `prefers-reduced-motion` respected
- [ ] Max-width `1180px` containers aligned with nav
- [ ] No grid background on hero (video only)
- [ ] Green ambient glow on section backgrounds
