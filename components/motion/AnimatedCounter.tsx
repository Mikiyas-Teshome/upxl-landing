"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { statValueLg } from "@/lib/design-system/classes";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    if (reduced || !inView) return;

    const duration = 1600;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(value * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplay(value);
        setGlow(true);
        const t = setTimeout(() => setGlow(false), 1200);
        return () => clearTimeout(t);
      }
    };

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value]);

  return (
    <span
      ref={ref}
      className={cn(
        statValueLg,
        "transition-[text-shadow,color] duration-700",
        glow && "text-neon drop-shadow-[0_0_28px_rgba(74,222,128,0.5)]",
        className,
      )}
    >
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
