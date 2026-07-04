"use client";

import { m } from "framer-motion";
import { X } from "lucide-react";

import {
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/motion/ScrollReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AFTER_METRICS, PAIN_POINTS } from "@/lib/landing/content";
import {
  glassCardShine,
  gradients,
  metricRow,
  metricsPanel,
  metricsPanelHeader,
  painPanel,
  painPanelHeader,
  painRow,
  scrollFadeLeft,
  scrollFadeRight,
  scrollFadeUp,
  sectionContainer,
  sectionDescription,
  sectionHeaderBlock,
  sectionPadding,
  sectionShell,
  sectionTitle,
  statIndex,
  subsectionEyebrow,
} from "@/lib/design-system";
import { cn } from "@/lib/utils";

function PainPointRow({
  point,
  index,
  isLast,
}: {
  point: string;
  index: number;
  isLast: boolean;
}) {
  return (
    <li className={cn(painRow, !isLast && "border-b border-white/[0.06]")}>
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-skip/25 bg-skip/[0.08] transition-colors duration-300 group-hover/row:border-skip/45 group-hover/row:bg-skip/15">
        <X className="h-3 w-3 text-skip" strokeWidth={2.5} />
      </span>
      <span className="flex-1 pr-6 font-hero text-[14px] leading-[1.55] text-hero-muted transition-colors duration-300 group-hover/row:text-white">
        {point}
      </span>
      <span className={statIndex}>{String(index + 1).padStart(2, "0")}</span>
    </li>
  );
}

function PainPanel() {
  return (
    <div className={painPanel}>
      <div
        className={cn(glassCardShine, "from-skip/[0.04]")}
        aria-hidden
      />

      <div
        aria-hidden
        className="pointer-events-none absolute -left-12 top-0 h-56 w-56 rounded-full opacity-40 blur-3xl"
        style={{ background: "rgba(255,68,85,0.1)" }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-skip/40 to-transparent transition-transform duration-700 group-hover/panel:scale-x-100"
      />

      <div className={painPanelHeader}>
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-skip shadow-[0_0_8px_rgba(255,68,85,0.5)]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-skip">
            Without a system
          </span>
        </div>
        <span className="rounded-full border border-skip/25 bg-skip/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-skip">
          Problems
        </span>
      </div>

      <ul className="flex flex-1 flex-col px-5 py-2">
        <ScrollStagger className="flex flex-col" stagger={0.06}>
          {PAIN_POINTS.map((point, i) => (
            <ScrollStaggerItem key={point}>
              <PainPointRow
                point={point}
                index={i}
                isLast={i === PAIN_POINTS.length - 1}
              />
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </ul>
    </div>
  );
}

function MetricRow({
  label,
  value,
  delta,
  index,
  isLast,
}: {
  label: string;
  value: string;
  delta: string;
  index: number;
  isLast: boolean;
}) {
  const reduced = useReducedMotion();

  return (
    <div
      className={cn(metricRow, !isLast && "border-b border-white/[0.06]")}
      data-interactive
    >
      {!reduced && (
        <m.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.6, delay: 0.1 + index * 0.07, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-primary/30 via-neon/15 to-transparent"
          aria-hidden
        />
      )}

      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-muted transition-colors group-hover/row:text-text-secondary">
        {label}
      </span>

      <div className="flex shrink-0 items-center gap-2">
        <span className="font-hero text-xl font-semibold tabular-nums tracking-tight text-white transition-colors group-hover/row:text-neon">
          {value}
        </span>
        <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-primary">
          {delta}
        </span>
      </div>
    </div>
  );
}

function ResultsPanel() {
  const reduced = useReducedMotion();

  return (
    <aside className={cn(metricsPanel, "h-full")}>
      <div className={glassCardShine} aria-hidden />

      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 top-0 h-56 w-56 rounded-full opacity-50 blur-3xl"
        style={{ background: "rgba(74,222,128,0.12)" }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-neon/40 to-transparent transition-transform duration-700 group-hover/panel:scale-x-100"
      />

      <div className={metricsPanelHeader}>
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "h-2 w-2 rounded-full bg-neon shadow-[0_0_8px_rgba(74,222,128,0.6)]",
              !reduced && "animate-live-pulse",
            )}
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-primary">
            UPXL — After 30 days
          </span>
        </div>
        <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-neon">
          Results
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 py-2">
        <ScrollStagger className="flex flex-col" stagger={0.06}>
          {AFTER_METRICS.map((metric, i) => (
            <ScrollStaggerItem key={metric.label}>
              <MetricRow
                {...metric}
                index={i}
                isLast={i === AFTER_METRICS.length - 1}
              />
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </aside>
  );
}

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className={cn(sectionShell, "overflow-hidden")}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-40"
          style={{ background: gradients.sectionGlow }}
        />
      </div>

      <div className={cn(sectionContainer, sectionPadding, "relative")}>
        {/* Row 1 — heading */}
        <ScrollReveal variants={scrollFadeUp} className={cn(sectionHeaderBlock, "mb-12 lg:mb-14")}>
          <div className="mb-5 flex items-center justify-center gap-3">
            <span
              aria-hidden
              className="block h-px w-8 shrink-0 bg-gradient-to-r from-transparent to-skip/50"
            />
            <p className={subsectionEyebrow}>The problem</p>
            <span
              aria-hidden
              className="block h-px w-8 shrink-0 bg-gradient-to-l from-transparent to-skip/50"
            />
          </div>

          <h2 id="problem-heading" className={sectionTitle}>
            Upwork rewards <span className="text-neon">systems,</span> not skills.
          </h2>

          <p className={cn(sectionDescription, "mx-auto mt-4 max-w-xl")}>
            The best developer doesn&apos;t always win. The most strategic one does.
          </p>
        </ScrollReveal>

        {/* Row 2 — parallel panels */}
        <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">
          <ScrollReveal variants={scrollFadeLeft} className="h-full">
            <PainPanel />
          </ScrollReveal>

          <ScrollReveal variants={scrollFadeRight} className="h-full">
            <ResultsPanel />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
