/**
 * Tailwind class presets — copy these into components for visual consistency.
 * Import via `@/lib/design-system`.
 */

/** Primary marketing CTA — white fill, black text (hero style) */
export const ctaSolid =
  "inline-flex h-11 items-center justify-center rounded-[4px] bg-white px-7 font-hero text-[12px] font-semibold uppercase tracking-[0.08em] text-black transition-colors hover:bg-white/90";

/** Secondary marketing CTA — ghost with white border */
export const ctaOutline =
  "inline-flex h-11 items-center justify-center rounded-[4px] border border-white/25 bg-transparent px-7 font-hero text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white/40 hover:bg-white/[0.03]";

/** Nav / compact outline CTA */
export const ctaOutlineCompact =
  "inline-flex h-9 items-center justify-center rounded-[4px] border border-white/25 px-4 font-hero text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white/40 hover:bg-white/[0.03]";

/** In-content primary CTA — uses brand green (sections below hero) */
export const ctaPrimary =
  "inline-flex h-11 items-center justify-center rounded-[4px] bg-primary px-7 font-hero text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-primary-hover hover:shadow-[0_0_32px_rgba(21,128,61,0.35)]";

/** Hero headline */
export const heroHeadline =
  "font-hero text-[clamp(2.375rem,5.8vw,4.25rem)] font-semibold uppercase leading-[1.08] tracking-[-0.02em] text-white";

/** Hero subhead */
export const heroSubhead =
  "font-hero text-[15px] font-normal leading-[1.65] text-[#a3a3a3] sm:text-[16px]";

/** Section headline — matches hero voice at smaller scale */
export const sectionHeadline =
  "font-hero text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-text";

/** Section subhead */
export const sectionSubhead =
  "font-body text-base leading-[1.7] text-text-secondary lg:text-[17px]";

/** Section eyebrow */
export const sectionEyebrow =
  "font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted";

/** Nav link */
export const navLink =
  "font-hero text-[14px] font-normal text-[#a3a3a3] transition-colors hover:text-white";

/** Trust / logo bar item */
export const trustBarItem =
  "whitespace-nowrap px-6 font-hero text-[13px] font-medium uppercase tracking-[0.06em] text-white/30";

/** Trust bar container */
export const trustBarShell =
  "border-t border-white/[0.08] bg-black/50";

/** Content section shell (below hero) */
export const sectionShell =
  "relative z-[2] bg-bg px-6 py-20 lg:px-10 lg:py-24";

/** Content section inner container */
export const sectionContainer = "mx-auto w-full max-w-[1180px]";

/** Social proof line */
export const socialProofText = "font-hero text-[13px] font-normal text-[#a3a3a3]";

/** Card on content sections */
export const contentCard =
  "rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong";

/** Stats band — bridges hero → content */
export const statsBarShell =
  "relative z-[2] border-t border-white/[0.08] bg-bg";

/** Stat number */
export const statValue =
  "font-hero text-[clamp(2rem,3.5vw,2.5rem)] font-semibold leading-none tracking-[-0.02em] text-white";

/** Stat label */
export const statLabel =
  "mt-3 font-hero text-[11px] font-normal uppercase tracking-[0.1em] text-hero-muted";

/** Futuristic glass card */
export const glassCard =
  "group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-md transition-[border-color,box-shadow,transform] duration-500 hover:border-primary/30 hover:shadow-[0_32px_64px_rgba(0,0,0,0.45),0_0_0_1px_rgba(74,222,128,0.1)]";

/** Glass card inner shine overlay */
export const glassCardShine =
  "pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100";

/** Section header block */
export const sectionHeaderBlock = "mx-auto max-w-[640px] text-center";

/** Section title — major sections only (Problem, Features, etc.) */
export const sectionTitle =
  "font-hero text-[clamp(1.625rem,3.2vw,2.375rem)] font-semibold uppercase leading-[1.12] tracking-[-0.02em] text-white";

/** Subsection eyebrow — compact bands below hero (Stats, marquees) */
export const subsectionEyebrow =
  "font-mono text-[11px] uppercase tracking-[0.14em] text-primary";

/** Subsection shell — tighter than hero/major sections */
export const subsectionShell =
  "relative z-[2] border-t border-white/[0.06] bg-bg";

/** Subsection padding */
export const subsectionPadding = "px-6 py-12 lg:px-10 lg:py-14";

/** Subsection header row — left-aligned, minimal copy */
export const subsectionHeader =
  "mb-8 flex items-center gap-3 lg:mb-10";

/** Section description under title */
export const sectionDescription =
  "mt-4 font-hero text-[15px] leading-[1.65] text-hero-muted sm:text-[16px]";

/** Eyebrow with line accent */
export const sectionEyebrowLine =
  "font-mono text-[11px] uppercase tracking-[0.16em] text-primary";

/** Stat card index */
export const statIndex =
  "font-mono text-[10px] uppercase tracking-[0.14em] text-white/25";

/** Large stat value — futuristic */
export const statValueLg =
  "font-hero text-[clamp(2rem,3.2vw,2.75rem)] font-semibold tabular-nums leading-none tracking-[-0.03em] text-white";

/** Major section padding */
export const sectionPadding = "px-6 py-16 lg:px-10 lg:py-24";

/** Pain panel — mirrors metricsPanel, red accent */
export const painPanel =
  "group/panel relative flex h-full flex-col overflow-hidden rounded-2xl border border-skip/20 bg-gradient-to-b from-skip/[0.04] to-white/[0.01] shadow-[0_24px_64px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[border-color,box-shadow] duration-500 hover:border-skip/35 hover:shadow-[0_32px_72px_rgba(0,0,0,0.45),0_0_56px_rgba(255,68,85,0.08)]";

/** Pain panel header */
export const painPanelHeader =
  "relative flex items-center justify-between gap-3 border-b border-skip/15 bg-skip/[0.06] px-5 py-4";

/** Pain list row — mirrors metricRow */
export const painRow =
  "group/row relative flex items-start gap-3 py-3.5 transition-colors duration-300 hover:bg-skip/[0.04] sm:px-1";

/** Metrics / success panel — green accent glass */
export const metricsPanel =
  "group/panel relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-b from-white/[0.04] to-white/[0.01] shadow-[0_24px_64px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[border-color,box-shadow] duration-500 hover:border-primary/40 hover:shadow-[0_32px_72px_rgba(0,0,0,0.45),0_0_56px_rgba(21,128,61,0.1)]";

/** Metrics panel header */
export const metricsPanelHeader =
  "relative flex items-center justify-between gap-3 border-b border-primary/15 bg-primary/[0.07] px-5 py-4";

/** Metric row inside panel — list style */
export const metricRow =
  "group/row relative flex items-center justify-between gap-4 py-3.5 transition-colors duration-300 hover:bg-primary/[0.03] sm:px-1";

/** Stats section shell — alias for subsection band */
export const statsSectionShell = subsectionShell;

