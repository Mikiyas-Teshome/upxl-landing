"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { STATS } from "@/lib/fable/content";

import { Reveal } from "./Reveal";

type FableCounterProps = {
  count: number;
  decimal?: boolean;
  pad?: number;
};

function FableCounter({ count, decimal, pad = 0 }: FableCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;

    if (reduced) {
      if (decimal) {
        el.textContent = String(count).padStart(2, "0");
      } else {
        el.textContent = String(count).padStart(pad, "0");
      }
      return;
    }

    const dur = 1600;
    const t0 = performance.now();
    const initialPad = el.textContent?.length ?? pad;

    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(count * eased);
      el.textContent = String(val).padStart(initialPad, "0");
      if (p < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [count, decimal, inView, pad, reduced]);

  return <span ref={ref} data-count={count}>0</span>;
}

function MoneyCounter({ cents }: { cents: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;

    if (reduced) {
      el.textContent = (cents / 100).toFixed(2);
      return;
    }

    const dur = 1600;
    const t0 = performance.now();

    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(cents * eased);
      el.textContent = (val / 100).toFixed(2);
      if (p < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [cents, inView, reduced]);

  return <span ref={ref}>0.00</span>;
}

const DELAYS = [0, 1, 2, 3] as const;

export function FableStats() {
  return (
    <section className="fable-stats" aria-labelledby="fable-stats-heading">
      <div className="fable-wrap">
        <h2 id="fable-stats-heading" className="fable-sr-only">
          Upwork freelancer statistics that UPXL improves
        </h2>
        <div className="fable-stats-grid">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={DELAYS[i] ?? 0} className="fable-stat">
              <div className="num">
                {"money" in stat && stat.money ? (
                  <>
                    $<MoneyCounter cents={stat.count} />
                  </>
                ) : "decimal" in stat && stat.decimal ? (
                  <>
                    $0.<FableCounter count={stat.count} decimal />
                  </>
                ) : (
                  <>
                    {"prefix" in stat && stat.prefix}
                    <FableCounter count={stat.count} />
                    {"suffix" in stat && stat.suffix}
                  </>
                )}
              </div>
              <div className="lab">{stat.label}</div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={4}>
          <p className="fable-stats-caption">
            // Upwork platform averages, 2026. UPXL exists because the odds are rigged against
            freelancers without a system.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
