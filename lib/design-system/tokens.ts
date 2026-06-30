/**
 * UPXL design tokens — canonical source for landing page UI.
 * Primary brand color is fixed; do not change without product approval.
 *
 * Live reference: components/landing/Hero.tsx + Navbar.tsx
 */

/** Locked brand primary — Upwork green */
export const PRIMARY = "#15803D" as const;

export const colors = {
  primary: PRIMARY,
  primaryHover: "#16a34a",
  primaryMuted: "rgba(21, 128, 61, 0.14)",

  /** Hero / cinematic surfaces */
  heroBg: "#000000",
  heroText: "#FFFFFF",
  heroMuted: "#a3a3a3",
  heroBorder: "rgba(255, 255, 255, 0.25)",
  heroBorderSubtle: "rgba(255, 255, 255, 0.08)",
  heroSurface: "rgba(0, 0, 0, 0.5)",

  /** Content sections (below hero) */
  bg: "#07090f",
  surface: "#0c0f1a",
  surfaceRaised: "#121828",
  surfaceOverlay: "#1a2235",

  text: "#e8edf8",
  textSecondary: "#9aa3ba",
  textMuted: "#5a6680",

  border: "#1c2438",
  borderStrong: "#242e45",

  neon: "#4ade80",
  star: "#f5c542",

  go: PRIMARY,
  review: "#ffb800",
  skip: "#ff4455",
  info: "#3d9eff",
  ai: "#9b6dff",
} as const;

export const typography = {
  hero: {
    fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    h1: "clamp(2.375rem, 5.8vw, 4.25rem)",
    h1Weight: 600,
    h1Leading: 1.08,
    h1Tracking: "-0.02em",
    body: "15px",
    bodyLg: "16px",
    bodyLeading: 1.65,
    label: "12px",
    labelTracking: "0.08em",
    nav: "14px",
  },
  section: {
    h2: "clamp(1.75rem, 3.5vw, 2.75rem)",
    h2Weight: 600,
    body: "16px",
    bodyLeading: 1.7,
    eyebrow: "11px",
    eyebrowTracking: "0.12em",
  },
  display: {
    fontFamily: "var(--font-syne), ui-sans-serif, sans-serif",
  },
  body: {
    fontFamily: "var(--font-outfit), ui-sans-serif, sans-serif",
  },
  mono: {
    fontFamily: "var(--font-jetbrains), ui-monospace, monospace",
  },
} as const;

export const layout = {
  containerHero: "1100px",
  containerContent: "1180px",
  containerNarrow: "860px",
  navHeight: "60px",
  sectionPaddingY: "6rem",
  subsectionPaddingY: "3rem",
  subsectionPaddingYLg: "3.5rem",
  sectionPaddingX: "1.5rem",
  sectionPaddingXLg: "2.5rem",
} as const;

export const radius = {
  cta: "4px",
  card: "12px",
  pill: "9999px",
} as const;

export const motion = {
  ease: [0.25, 0.1, 0.25, 1] as const,
  easeOut: [0.16, 1, 0.3, 1] as const,
  fadeUpDuration: 0.65,
  fadeUpStagger: 0.07,
  fadeUpInitialDelay: 0.15,
  revealY: 20,
  scrollStagger: 0.12,
  scrollDuration: 0.75,
} as const;
