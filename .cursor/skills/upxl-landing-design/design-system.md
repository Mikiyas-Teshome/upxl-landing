# Fable Design System

**Canonical reference:** `docs/index.html` + live components in `components/fable/`

---

## Theme Tokens (`styles/fable.css`)

Set on `:root` and `[data-theme="dark"]`; light overrides on `[data-theme="light"]`.

| Token | Dark | Purpose |
|-------|------|---------|
| `--bg` | `#050807` | Page background |
| `--ink` | `#e8f0ea` | Primary text |
| `--ink-dim` | `#9fb3a6` | Secondary text |
| `--green` / `--lime` | `#4ade80` / `#a3e635` | Accents, success |
| `--grad` | lime→green gradient | Primary buttons |
| `--stroke-2` | white 8% | Borders |
| `--input-bg` | white 4.5% | Form fields |
| `--card-bg-from/to` | glass gradient | Cards, modals |
| `--radius` | `18px` | Card radius |

Light theme mirrors Fable palette: `--bg: #f7faf8`, `--ink: #0a120d`, deeper greens.

## Typography

```css
font-family: var(--font-bricolage)   /* headlines */
font-family: var(--font-instrument)  /* body, inputs */
font-family: var(--font-jetbrains)   /* kickers, badges */
```

| Class | Use |
|-------|-----|
| `.fable-kicker` | Eyebrow labels (mono, uppercase) |
| `.fable-hero-title` | Hero H1 |
| `.fable-section-title` | Section H2 |
| `.fable-btn` | Green gradient pill CTA |
| `.fable-btn-ghost` | Secondary / skip actions |
| `.fable-nav-cta` | Nav waitlist button |

## Page Shell

```tsx
<div className="fable-page">
  <div className="fable-noise" aria-hidden />
  <FableNav />
  <main>{/* sections */}</main>
  <FableFooter />
</div>
```

## Glass Cards

- Border: `var(--stroke-2)`
- Background: `linear-gradient(160deg, var(--card-bg-from), var(--card-bg-to))`
- Shadow: `var(--card-shadow)`
- Feature cards: `.fable-feat` with icon in `.fable-feat-icon`

## Forms & Modals

| Pattern | Class |
|---------|-------|
| Waitlist inline form | `.fable-wl-form` |
| Profile modal | `.fable-modal`, `.fable-modal-backdrop` |
| Select wrapper | `.fable-modal-select` (custom chevron, `appearance: none`) |
| Honeypot | `.fable-hp` (off-screen `website` field) |

Modal containers need `color-scheme: dark|light` matching theme.

## Product Showcase

- Data: `SHOWCASE_FEATURES` from `lib/fable/showcase.generated.ts`
- UI: `FableProductShowcase` + `ShowcaseCarousel` per feature tab
- Images: `public/images/showcase/<folder>/*.png`
- Sync: `npm run showcase:sync` (also runs on build)

## Browser Mockup (Hero)

Classes: `.fable-mock`, `.fable-browser`, `.fable-gauge`, `.fable-mrow` — dashboard preview in hero.

## Internal Admin (`styles/internal.css`)

Separate token set: `--internal-bg`, `--internal-ink`, `--internal-accent`, etc. on `.internal-shell`. Shares `data-theme` with landing via `ThemeToggle`.

## Do Not

- Use `lib/design-system/` Tailwind presets for Fable work
- Use Inter, Outfit, Syne, or old `#15803D` locked primary
- Hardcode colors — always CSS variables
- Show public waitlist count on landing
