# Landing Page Sections Blueprint

Maps `docs/UPXL_Landing.html` sections to React components. Build top-to-bottom.

---

## 1. Global Shell (`app/layout.tsx`)

**Metadata:**
- Title: `UPXL — The Upwork Operating System`
- Description: `Stop guessing. Start winning on Upwork. UPXL vets clients, writes AI proposals, and tracks every deal — automatically.`

**Includes:** NoiseOverlay, GridBackground (or in page), ScrollProgress, CustomCursor (client, desktop-only)

---

## 2. Navbar (`Navbar.tsx`)

- Fixed 64px, glass blur, border-b
- Logo: UP (green) + XL (white)
- Links: Features · How It Works · Early Access
- CTA: "Join Waitlist" → `#waitlist`
- On scroll >80px: border tint primary/20

---

## 3. Hero (`Hero.tsx` + `HeroTerminal.tsx`)

**Layout:** 2-col grid lg+, min-h-screen, pt-32

**Left column:**
- Eyebrow: `— Upwork Operating System`
- H1: `Stop guessing.` / cycling word (`winning` → `closing` → `scaling`) / `on Upwork.`
- Sub: `UPXL vets clients in seconds, writes proposals in your voice, and tracks every deal — so you bid less and close more.`
- WaitlistForm + meta: `Free during beta · 127 freelancers already on the list`
- Floating badges: GO Score 92/100 · Win Rate +18% · Connects saved 47

**Right column (lg+ only):**
- Animated terminal demo (see Terminal Sequence below)

**Background:** 3 drifting orbs within hero

---

## 4. Stats Bar (`StatsBar.tsx`)

Full-width band, surface bg, 4 stats with dividers:

| Value | Label |
|-------|-------|
| 8% | Average Upwork Win Rate |
| 12:1 | Proposals Per Contract |
| +35% | Reply Lift with Work Sample |
| 68% | Clients Prefer Niche Experts |

Animate numbers on scroll into view with glow flash at end.

---

## 5. Problem Section (`ProblemSection.tsx`)

**Left:** Tag `— The Problem` · H2 `Upwork rewards systems, not just skills.` · body copy · 5 pain items with ✗

**Right:** "UPXL — After 30 Days" metrics card (5 rows with deltas)

---

## 6. Features Grid (`FeaturesGrid.tsx`)

**Header (centered):** Tag `— The System` · H2 `9 modules. One operating system.`

**Grid:** 3×3 on desktop, 9 ModuleCard components

Each card: icon · name · description · badge (AI Powered / Core Feature) · data-tilt

See `product-context.md` for module names/descriptions.

---

## 7. How It Works (`HowItWorks.tsx`)

**Header:** Tag `— How It Works` · H2 `Up and running in 5 minutes.`

**Timeline:** 3 steps with numbered circles connected by gradient line

| # | Title | Description |
|---|-------|-------------|
| 01 | Install Chrome Extension | Overlays on Upwork, vetting inline |
| 02 | Train It On Your Voice | Upload 3–5 proposals, ~3 min |
| 03 | Bid Smart, Close More | Vetting + CRM + chat context |

---

## 8. Testimonials (`TestimonialsMarquee.tsx`)

- Label: `— What beta testers are saying`
- Infinite horizontal scroll, 6 cards duplicated for seamless loop
- Pause on hover, edge fade gradients
- Card: 5 stars · quote · avatar initials · name · role

---

## 9. Vetting Score Demo (`VettingScoreDemo.tsx`)

**Left:** Tag `— Client Vetting Score` · H2 `Know in seconds. Bid with confidence.` · explanation · 4 breakdown bars

**Right:** SVG ring animating 0→92 · "✅ GO — Bid on this job" pill

Breakdown bars animate width on scroll into view.

---

## 10. Final CTA (`FinalCTA.tsx`)

**id:** `waitlist`

- Live pill: pulsing dot + waitlist count
- H2: `Your Upwork system starts here.`
- Sub + offer chips (Free beta · No credit card · Extension · Cancel anytime)
- WaitlistForm duplicate
- Grid + glow background effects

---

## 11. Footer (`Footer.tsx`)

Logo + `© 2026 UPXL · The Upwork Operating System`

---

## Terminal Animation Sequence

Loop after 4s pause. Commands and output:

```
$ upxl scan --niche "NestJS + AI" --today
  Scanning 847 new jobs...
  Applied your niche filter...
  ✓ 11 high-signal matches found

$ upxl vet --job "Senior NestJS + AI Expert"
  Fetching client data...
  ─────────────────
  Payment Verified   ✓ YES    +30 pts
  Hire Rate 73%      HIGH     +22 pts
  Spent $24,500      SOLID    +20 pts
  Competition: 8     LOW      +20 pts
  ─────────────────
  Score: 92/100   →   ✅ GO

$ upxl propose --generate
  Loading your voice model...
  ✓ Proposal ready in 8s. Opening draft...
```

Implement with staggered Framer Motion or custom typewriter hook.

---

## WaitlistForm Behavior

1. Email input + submit button
2. On submit: fade form, show success banner
3. Increment waitlist counter (127→128) — wire to API later
4. TODO API: `POST /api/waitlist`

---

## Page Flow Diagram

```
Nav
 ↓
Hero (terminal)
 ↓
Stats Bar
 ↓
Problem
 ↓
Features (#features)
 ↓
How It Works (#how)
 ↓
Testimonials
 ↓
Vetting Score Demo
 ↓
Final CTA (#waitlist)
 ↓
Footer
```

---

## Award-Level Enhancements (beyond HTML reference)

Consider adding when polishing:

- Page load stagger on hero elements
- Smooth anchor scroll with offset for fixed nav
- Subtle parallax on orbs tied to scroll
- WebGL or canvas grid distortion on hero (optional, performance-gated)
- OpenGraph image with terminal + score ring preview
- Lighthouse 95+ target: minimal JS, optimized fonts
