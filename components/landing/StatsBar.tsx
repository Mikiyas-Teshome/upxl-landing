"use client";

import { m } from "framer-motion";

import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import {
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/motion/ScrollReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { STATS } from "@/lib/constants";
import {
  glassCard,
  glassCardShine,
  gradients,
  scrollFadeUp,
  sectionContainer,
  statIndex,
  statLabel,
  statsSectionShell,
  subsectionEyebrow,
  subsectionHeader,
  subsectionPadding,
} from "@/lib/design-system";
import { cn } from "@/lib/utils";

function StatCard({
  index,
  value,
  prefix,
  suffix,
  label,
}: {
  index: number;
  value: number;
  prefix: string;
  suffix: string;
  label: string;
}) {
  const reduced = useReducedMotion();

  return (
    <article
      className={cn(glassCard, "flex min-h-[160px] flex-col justify-between lg:min-h-[172px]")}
    >
      <div className={glassCardShine} aria-hidden />

      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: "rgba(74,222,128,0.15)" }}
      />

      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-neon/50 to-transparent transition-transform duration-700 group-hover:scale-x-100"
      />

      <span className={statIndex}>{String(index + 1).padStart(2, "0")}</span>

      <div className="mt-auto pt-5">
        <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
        <p className={statLabel}>{label}</p>
      </div>

      {!reduced && (
        <m.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 1.2, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-6 bottom-0 h-px origin-left bg-gradient-to-r from-primary/40 via-neon/20 to-transparent"
        />
      )}
    </article>
  );
}

export function StatsBar() {
  return (
    <section id="stats" aria-labelledby="stats-heading" className={statsSectionShell}>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-60"
          style={{ background: gradients.sectionGlow }}
        />
        <div
          className="absolute inset-x-0 top-0 h-16"
          style={{ background: gradients.heroFadeBottom }}
        />
      </div>

      <div className={cn(sectionContainer, subsectionPadding, "relative")}>
        <ScrollReveal variants={scrollFadeUp} className={subsectionHeader}>
          <span
            aria-hidden
            className="block h-px w-8 shrink-0 bg-gradient-to-r from-primary/50 to-transparent"
          />
          <p id="stats-heading" className={subsectionEyebrow}>
            The Upwork reality
          </p>
        </ScrollReveal>

        <ScrollStagger className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-4">
          {STATS.map((stat, i) => (
            <ScrollStaggerItem key={stat.label}>
              <StatCard
                index={i}
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
              />
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
