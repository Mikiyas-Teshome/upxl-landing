"use client";

import { m } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.5 },
  },
};

const cardIn = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroBento() {
  const reduced = useReducedMotion();

  return (
    <m.div
      variants={stagger}
      initial={reduced ? false : "hidden"}
      animate="visible"
      className="grid w-full gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
    >
      <m.article
        variants={cardIn}
        className={cn(
          "group relative overflow-hidden rounded-2xl border border-border/80 bg-surface/60 p-5 backdrop-blur-xl",
          "sm:col-span-1 lg:row-span-2",
        )}
        style={{
          boxShadow: "0 24px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-3xl"
          style={{ background: "rgba(74,222,128,0.12)" }}
        />
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
            Client Vetting
          </span>
          <span className="rounded-full border border-go/30 bg-go/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neon">
            GO
          </span>
        </div>

        <div className="flex items-center gap-4">
          <ScoreRingMini score={92} reduced={reduced} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-lg font-bold text-text">Acme Corp</p>
            <p className="mt-0.5 font-mono text-[11px] text-text-muted">React SaaS · $8k–$12k</p>
            <ul className="mt-3 space-y-1.5">
              {["Payment verified", "Hire rate 78%", "Low competition"].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 font-mono text-[10px] text-text-secondary"
                >
                  <Check className="h-3 w-3 shrink-0 text-neon" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </m.article>

      <m.article
        variants={cardIn}
        className="relative overflow-hidden rounded-2xl border border-border/80 bg-surface/60 p-5 backdrop-blur-xl lg:col-span-2"
        style={{
          boxShadow: "0 24px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
            AI Proposal
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-ai/25 bg-ai/10 px-2.5 py-0.5 font-mono text-[10px] text-ai">
            <Sparkles className="h-3 w-3" />
            Your voice
          </span>
        </div>
        <p className="font-body text-[15px] leading-relaxed text-text-secondary">
          <span className="text-text">Hi Sarah —</span> I noticed your React migration needs
          someone who&apos;s shipped{" "}
          <span className="text-neon">production SaaS</span> before. Here&apos;s how I&apos;d
          approach the auth layer…
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
          <span className="font-mono text-[10px] text-text-muted">Generated in 4 min</span>
          <span className="font-mono text-[10px] text-primary">Send proposal →</span>
        </div>
      </m.article>

      <m.article
        variants={cardIn}
        className="relative overflow-hidden rounded-2xl border border-border/80 bg-surface/60 p-5 backdrop-blur-xl"
        style={{
          boxShadow: "0 24px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
          CRM Pipeline
        </span>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { stage: "Prospect", count: 12, color: "text-text-muted" },
            { stage: "Interview", count: 4, color: "text-review" },
            { stage: "Won", count: 3, color: "text-neon" },
          ].map((col) => (
            <div
              key={col.stage}
              className="rounded-lg border border-border/60 bg-bg/50 px-2 py-3 text-center"
            >
              <div className={cn("font-display text-xl font-extrabold", col.color)}>
                {col.count}
              </div>
              <div className="mt-1 font-mono text-[8px] uppercase tracking-wider text-text-muted">
                {col.stage}
              </div>
            </div>
          ))}
        </div>
      </m.article>

      <m.article
        variants={cardIn}
        className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/12 via-surface/60 to-surface/40 p-5 backdrop-blur-xl"
        style={{
          boxShadow: "0 24px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(74,222,128,0.08)",
        }}
      >
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neon/80">
            This week
          </span>
          <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-text">
            +18%
          </p>
          <p className="font-mono text-[11px] text-text-muted">Win rate vs last month</p>
        </div>
        <div className="mt-4 flex items-center gap-1.5 font-mono text-[10px] text-neon">
          View analytics
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </m.article>
    </m.div>
  );
}

function ScoreRingMini({ score, reduced }: { score: number; reduced: boolean }) {
  const r = 36;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative h-[88px] w-[88px] shrink-0">
      <svg className="-rotate-90" width={88} height={88} viewBox="0 0 88 88" aria-hidden>
        <circle
          cx={44}
          cy={44}
          r={r}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth={5}
        />
        <m.circle
          cx={44}
          cy={44}
          r={r}
          fill="none"
          stroke="var(--color-neon)"
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: reduced ? 0 : 1.6, ease: [0.4, 0, 0.2, 1], delay: 0.6 }}
          style={{ filter: "drop-shadow(0 0 6px rgba(74,222,128,0.5))" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-xl font-extrabold leading-none text-neon">{score}</span>
      </div>
    </div>
  );
}
