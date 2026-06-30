"use client";

import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollViewport } from "@/lib/design-system/motion";
import { cn } from "@/lib/utils";

type ScrollRevealProps = {
  children?: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "div" | "section" | "article" | "header" | "p" | "h2" | "h3" | "span";
  custom?: number;
  once?: boolean;
};

export function ScrollReveal({
  children,
  className,
  variants,
  delay = 0,
  as = "div",
  custom,
  once = true,
}: ScrollRevealProps) {
  const reduced = useReducedMotion();
  const Tag = m[as];

  if (reduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      custom={custom}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...scrollViewport, once }}
      variants={variants}
      transition={delay ? { delay } : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}

type ScrollStaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
};

export function ScrollStagger({
  children,
  className,
  stagger = 0.12,
}: ScrollStaggerProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ ...scrollViewport, once: true }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: 0.1 } },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function ScrollStaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y: 36, scale: 0.96, filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
