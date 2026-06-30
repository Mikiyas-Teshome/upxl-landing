"use client";

import { useEffect, useRef, useState } from "react";
import { m, useMotionValue, useSpring, useTransform } from "framer-motion";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/* ── Types ──────────────────────────────────────────────────────── */

type LineColor = "prompt" | "muted" | "go" | "info" | "ai" | "sep";

type TermLine = {
  id: string;
  text: string;
  color: LineColor;
  bold?: boolean;
};

type Phase = {
  command: string;
  lines: Array<{
    text: string;
    color: LineColor;
    bold?: boolean;
    delay?: number;
  }>;
};

/* ── Script ─────────────────────────────────────────────────────── */

const PHASES: Phase[] = [
  {
    command: 'upxl scan --niche "NestJS + AI" --today',
    lines: [
      { text: "  Scanning 847 new jobs...", color: "muted", delay: 180 },
      { text: "  Applied your niche filter...", color: "muted", delay: 340 },
      { text: "  ✓ 11 high-signal matches found", color: "go", delay: 280 },
    ],
  },
  {
    command: 'upxl vet --job "Senior NestJS + AI Expert"',
    lines: [
      { text: "  Fetching client data...", color: "muted", delay: 180 },
      { text: "  ─────────────────────────────", color: "sep", delay: 300 },
      { text: "  Payment Verified  ✓ YES    +30 pts", color: "go", delay: 180 },
      { text: "  Hire Rate 73%     HIGH     +22 pts", color: "go", delay: 140 },
      { text: "  Spent $24,500     SOLID    +20 pts", color: "info", delay: 140 },
      { text: "  Competition: 8    LOW      +20 pts", color: "go", delay: 140 },
      { text: "  ─────────────────────────────", color: "sep", delay: 140 },
      { text: "  Score: 92/100  →  ✅ GO", color: "go", bold: true, delay: 220 },
    ],
  },
  {
    command: "upxl propose --generate",
    lines: [
      { text: "  Loading your voice model...", color: "muted", delay: 180 },
      { text: "  ✓ Training on 5 past proposals", color: "ai", delay: 380 },
      { text: "  ✓ Proposal ready in 8s.", color: "go", delay: 300 },
      { text: "  Opening draft...", color: "muted", delay: 240 },
    ],
  },
];

const LINE_COLORS: Record<LineColor, string> = {
  prompt: "text-text",
  muted:  "text-text-muted",
  go:     "text-go",
  info:   "text-info",
  ai:     "text-ai",
  sep:    "text-border-strong",
};

/* ── Component ──────────────────────────────────────────────────── */

export function HeroTerminal() {
  const reduced = useReducedMotion();

  // Animation state
  const genRef     = useRef(0);
  const [lines, setLines]           = useState<TermLine[]>([]);
  const [typingText, setTypingText] = useState<string>("");
  const [showPrompt, setShowPrompt] = useState(true);

  // 3-D tilt via spring
  const mx   = useMotionValue(0);
  const my   = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]),  { stiffness: 280, damping: 28 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]),  { stiffness: 280, damping: 28 });

  /* Typewriter loop */
  useEffect(() => {
    if (reduced) return;

    const gen   = ++genRef.current;
    const alive = () => gen === genRef.current;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    async function run() {
      while (alive()) {
        for (const phase of PHASES) {
          if (!alive()) return;

          // Clear
          setLines([]);
          setTypingText("");
          setShowPrompt(false);
          await sleep(100);

          // Show idle cursor briefly
          setShowPrompt(true);
          await sleep(200);

          // Type command char by char
          const cmd = "$ " + phase.command;
          for (let i = 1; i <= cmd.length; i++) {
            if (!alive()) return;
            setTypingText(cmd.slice(0, i));
            await sleep(33);
          }

          if (!alive()) return;

          // Commit command
          setLines([{ id: "cmd", text: cmd, color: "prompt" }]);
          setTypingText("");

          // Output lines
          for (let j = 0; j < phase.lines.length; j++) {
            const line = phase.lines[j];
            await sleep(line.delay ?? 200);
            if (!alive()) return;
            setLines((prev) => [
              ...prev,
              {
                id:    `out-${j}`,
                text:  line.text,
                color: line.color,
                bold:  line.bold,
              },
            ]);
          }

          // Pause with idle cursor at bottom
          await sleep(2500);
        }
      }
    }

    run();
    return () => { genRef.current++; };
  }, [reduced]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width  - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  };
  const handleLeave = () => { mx.set(0); my.set(0); };

  const shell = (
    <Shell lines={lines} typingText={typingText} showPrompt={showPrompt} />
  );

  if (reduced) return shell;

  return (
    <m.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
    >
      {shell}
    </m.div>
  );
}

/* ── Shell (pure display) ───────────────────────────────────────── */

type ShellProps = {
  lines:       TermLine[];
  typingText:  string;
  showPrompt:  boolean;
};

function Shell({ lines, typingText, showPrompt }: ShellProps) {
  return (
    <div className="relative">
      {/* Outer glow halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[24px]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(21,128,61,0.28) 0%, transparent 70%)",
          filter: "blur(24px)",
        }}
      />

      {/* Gradient border ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[1px] rounded-[15px]"
        style={{
          background:
            "linear-gradient(140deg, rgba(21,128,61,0.55) 0%, rgba(61,158,255,0.2) 55%, rgba(21,128,61,0.1) 100%)",
        }}
      />

      {/* Window */}
      <div className="relative overflow-hidden rounded-[14px] border border-primary/20 bg-surface shadow-[0_40px_100px_rgba(0,0,0,0.7),0_0_0_1px_rgba(21,128,61,0.06)]">

        {/* Chrome bar */}
        <div className="flex items-center gap-1.5 border-b border-border bg-surface-raised px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 flex-1 text-center font-mono text-[11px] text-text-muted">
            upxl — operating system
          </span>
          <div className="flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full bg-go"
              style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
            />
            <span className="font-mono text-[10px] tracking-widest text-go">LIVE</span>
          </div>
        </div>

        {/* Terminal body */}
        <div className="relative min-h-[300px] overflow-hidden p-5 font-mono text-[12.5px] leading-[1.9]">

          {/* Scanlines */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.018]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 3px)",
            }}
          />

          {/* Committed lines */}
          {lines.map((line) => (
            <m.p
              key={line.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.18 }}
              className={cn(LINE_COLORS[line.color], line.bold && "font-bold")}
            >
              {line.text}
            </m.p>
          ))}

          {/* Active prompt / typing line */}
          {showPrompt && (
            <p className="whitespace-pre text-text">
              {typingText ? (
                <>
                  <span className="text-primary">{typingText[0]}</span>
                  {typingText.slice(1)}
                </>
              ) : (
                <span className="text-primary">$ </span>
              )}
              <span
                className="inline-block h-[13px] w-[7px] translate-y-[2px] bg-primary"
                style={{ animation: "cursor-blink 1s step-end infinite" }}
              />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
