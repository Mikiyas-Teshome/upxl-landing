/**
 * Reusable visual effects — shadows, gradients, borders.
 * Use inline style or Tailwind arbitrary values.
 */

export const shadows = {
  glowPrimary: "0 0 40px rgba(21, 128, 61, 0.25)",
  glowPrimaryStrong: "0 0 60px rgba(21, 128, 61, 0.45)",
  glowNeon: "0 0 32px rgba(74, 222, 128, 0.2)",
  card: "0 24px 48px rgba(0, 0, 0, 0.4)",
  cardHover: "0 32px 64px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(74, 222, 128, 0.12)",
  insetHighlight: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
} as const;

export const gradients = {
  /** Section ambient glow */
  sectionGlow:
    "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(21,128,61,0.12) 0%, transparent 70%)",
  /** Card top shine */
  cardShine:
    "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 40%)",
  /** Animated border gradient base */
  borderAccent:
    "linear-gradient(135deg, rgba(74,222,128,0.5) 0%, rgba(21,128,61,0.2) 50%, transparent 100%)",
  /** Hero → section fade */
  heroFadeBottom: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 100%)",
  /** Grid dot pattern */
  dotGrid: `radial-gradient(circle at center, rgba(74,222,128,0.08) 1px, transparent 1px)`,
} as const;

export const glass = {
  bg: "rgba(255, 255, 255, 0.02)",
  bgHover: "rgba(255, 255, 255, 0.04)",
  border: "rgba(255, 255, 255, 0.08)",
  borderHover: "rgba(74, 222, 128, 0.25)",
  blur: "12px",
} as const;
