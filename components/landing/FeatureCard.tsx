"use client";

import { TiltCard } from "@/components/motion/TiltCard";
import { Badge } from "@/components/ui/Badge";
import { FEATURE_ICONS } from "@/lib/landing/content";

type FeatureCardProps = {
  feature: (typeof import("@/lib/constants").FEATURES)[number];
};

export function FeatureCard({ feature }: FeatureCardProps) {
  const icon = FEATURE_ICONS[feature.name] ?? "✦";

  return (
    <TiltCard
      data-interactive
      className="h-full rounded-[10px] border border-border bg-bg p-6 transition-[border-color,background,box-shadow] duration-300 hover:border-primary/40 hover:bg-primary/[0.025] hover:shadow-[0_0_40px_rgba(21,128,61,0.08),inset_0_1px_0_rgba(21,128,61,0.12)]"
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-primary-muted text-xl transition-[transform,box-shadow] duration-300 group-hover:scale-105">
        {icon}
      </div>
      <h3 className="mb-2 font-display text-base font-bold text-text">{feature.name}</h3>
      <p className="text-[13px] leading-relaxed text-text-secondary">{feature.description}</p>
      <div className="mt-3.5">
        <Badge variant={feature.badge === "ai" ? "ai" : "core"}>
          {feature.badge === "ai" ? "AI Powered" : "Core Feature"}
        </Badge>
      </div>
    </TiltCard>
  );
}
