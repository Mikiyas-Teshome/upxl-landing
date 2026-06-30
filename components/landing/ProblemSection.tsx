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
  painCard,
  scrollFadeLeft,
  scrollFadeRight,
  sectionContainer,
  sectionDescription,
  sectionEyebrowLine,
  sectionPadding,
  sectionShell,
  sectionTitle,
} from "@/lib/design-system";
import { cn } from "@/lib/utils";

function PainPointItem({ point }: { point: string }) {
  return (
    <li className={painCard}>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-skip/60 transition-transform duration-500 group-hover:scale-y-100"
      />
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-skip/30 bg-skip/10">
        <X className="h-3 w-3 text-skip" strokeWidth={2.5} />
      </span>
      <span className="font-hero text-[14px] leading-snug text-text-secondary group-hover:text-text">
        {point}
      </span>
      <span className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" style={{ background: "rgba(255,68,85,0.12)" }} aria-hidden />
    </li>
  );
}

function MetricRow({
  label,
  value,
  delta,
  index,
}: {
  label: string;
  value: string;
  delta: string;
  index: number;
}) {
  const reduced = useReducedMotion();

  return (
    <div className={metricRow} data-interactive>
      {!reduced && (
        <m.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.5, delay: 0.15 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-y-2 left-0 w-0.5 origin-top rounded-full bg-primary/50"
          aria-hidden
        />
      )}
      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">
        {label}
      </span>
      <div className="flex items-center gap-2.5">
        <span className="font-hero text-lg font-semibold tabular-nums text-neon">{value}</span>
        <span className="rounded bg-primary/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wide text-primary">
          {delta}
        </span>
      </div>
    </div>
  );
}

function AfterMetricsCard() {
  const reduced = useReducedMotion();

  return (
    <aside className={metricsPanel}>
      <div className={glassCardShine} aria-hidden />

      <div
        aria-hidden
        className="pointer-events-none absolute -left-8 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "rgba(21,128,61,0.15)" }}
      />

      <div className={metricsPanelHeader}>
        <span
          className={cn(
            "h-2 w-2 rounded-full bg-neon",
            !reduced && "animate-live-pulse",
          )}
        />
        UPXL — After 30 days
      </div>

      <ScrollStagger className="flex flex-col gap-2.5 p-5" stagger={0.08}>
        {AFTER_METRICS.map((metric, i) => (
          <ScrollStaggerItem key={metric.label}>
            <MetricRow {...metric} index={i} />
          </ScrollStaggerItem>
        ))}
      </ScrollStagger>
    </aside>
  );
}

export function ProblemSection() {
  return (
    <section id="problem" aria-labelledby="problem-heading" className={cn(sectionShell, "overflow-hidden")}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-50"
          style={{ background: gradients.sectionGlow }}
        />
      </div>

      <div className={cn(sectionContainer, sectionPadding, "relative")}>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Left — problem copy + pain list */}
          <ScrollReveal variants={scrollFadeLeft}>
            <p className={sectionEyebrowLine}>The problem</p>

            <h2 id="problem-heading" className={cn(sectionTitle, "mt-4")}>
              Upwork rewards
              <br />
              <span className="text-neon">systems,</span> not skills.
            </h2>

            <p className={cn(sectionDescription, "max-w-lg")}>
              The best developer doesn&apos;t always win. The most strategic one does — without
              a system, you burn connects and sound like everyone else.
            </p>

            <ScrollStagger className="mt-8 flex flex-col gap-2.5" stagger={0.07}>
              {PAIN_POINTS.map((point) => (
                <ScrollStaggerItem key={point}>
                  <PainPointItem point={point} />
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </ScrollReveal>

          {/* Right — after metrics */}
          <ScrollReveal variants={scrollFadeRight} className="lg:sticky lg:top-24">
            <AfterMetricsCard />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
