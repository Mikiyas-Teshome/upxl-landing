"use client";

import { useRef, type MouseEvent } from "react";

import type { FEATURES } from "@/lib/fable/content";

import { FeatureIcon } from "./FeatureIcon";
import { Reveal } from "./Reveal";

type Feature = (typeof FEATURES)[number];

type FeatureCardProps = {
  feature: Feature;
  delay?: 0 | 1 | 2;
};

export function FeatureCard({ feature, delay = 0 }: FeatureCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal delay={delay}>
      <div className="fable-feat" ref={ref} onMouseMove={onMove}>
        <div className="icon">
          <FeatureIcon name={feature.icon} />
        </div>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        <span className="stat-tag">{feature.tag}</span>
      </div>
    </Reveal>
  );
}
