"use client";

import { m, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { SectionHeading } from "@/components/landing/layout/SectionHeading";
import { SectionShell } from "@/components/landing/layout/SectionShell";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { VETTING_BREAKDOWN, VETTING_SCORE } from "@/lib/landing/content";

const CIRCUMFERENCE = 565.5;
const RADIUS = 90;

function ScoreRing({ score, active }: { score: number; active: boolean }) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? score : 0);
  const offset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE;

  useEffect(() => {
    if (!active || reduced) {
      setDisplay(score);
      return;
    }

    const duration = 2000;
    const steps = 80;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const cur = Math.min(score, Math.round((score / steps) * step));
      setDisplay(cur);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [active, reduced, score]);

  return (
    <div className="relative h-[200px] w-[200px]">
      <svg
        className="-rotate-90"
        width={200}
        height={200}
        viewBox="0 0 200 200"
        aria-hidden
      >
        <circle
          cx={100}
          cy={100}
          r={RADIUS}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth={10}
        />
        <m.circle
          cx={100}
          cy={100}
          r={RADIUS}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          animate={{ strokeDashoffset: active ? offset : CIRCUMFERENCE }}
          transition={{ duration: reduced ? 0 : 2, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
          style={{ filter: "drop-shadow(0 0 8px rgba(21,128,61,0.6))" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-[42px] font-extrabold leading-none tracking-[-0.04em] text-primary">
          {display}
        </span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-text-muted">
          / 100
        </span>
      </div>
    </div>
  );
}

function BreakdownBar({
  label,
  points,
  width,
  index,
  active,
}: (typeof VETTING_BREAKDOWN)[number] & { index: number; active: boolean }) {
  const reduced = useReducedMotion();

  return (
    <li className="flex flex-col gap-1.5">
      <div className="flex justify-between font-mono text-[11px] tracking-wide">
        <span className="text-text-muted">{label}</span>
        <span className="text-primary">{points}</span>
      </div>
      <div className="h-[3px] overflow-hidden rounded-sm bg-border">
        <m.div
          className="h-full rounded-sm bg-primary"
          initial={{ width: 0 }}
          animate={{ width: active || reduced ? `${width}%` : 0 }}
          transition={{
            duration: reduced ? 0 : 1.5,
            ease: [0.4, 0, 0.2, 1],
            delay: reduced ? 0 : 0.4 + index * 0.2,
          }}
        />
      </div>
    </li>
  );
}

export function VettingScoreDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [showDecision, setShowDecision] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setShowDecision(true), reduced ? 0 : 2300);
    return () => clearTimeout(t);
  }, [inView, reduced]);

  return (
    <SectionShell innerClassName="max-w-7xl">
      <div ref={ref} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading
              tag="— Client Vetting Score"
              title={
                <>
                  Know in seconds.
                  <br />
                  <em className="text-primary not-italic">Bid with confidence.</em>
                </>
              }
              description="Every client gets an automated vetting score before you spend a single connect. Payment verified, hire rate, total spent, and competition level — all calculated instantly into a GO / REVIEW / SKIP decision."
            />
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-8 flex flex-col gap-3">
              {VETTING_BREAKDOWN.map((item, i) => (
                <BreakdownBar key={item.label} {...item} index={i} active={inView} />
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="flex flex-col items-center gap-8">
            <ScoreRing score={VETTING_SCORE} active={inView} />
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: showDecision ? 1 : 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary-muted px-4 py-2 font-mono text-[13px] font-medium text-primary"
            >
              ✅ GO — Bid on this job
            </m.div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
