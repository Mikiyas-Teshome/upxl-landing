"use client";

import { trustBarItem, trustBarShell } from "@/lib/design-system/classes";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type TrustStripProps = {
  items: readonly string[];
  className?: string;
};

function ModuleItem({ label, showDivider }: { label: string; showDivider: boolean }) {
  return (
    <div className="flex shrink-0 items-center">
      <span className={cn(trustBarItem, "px-8")}>{label}</span>
      {showDivider && <span aria-hidden className="h-5 w-px shrink-0 bg-white/10" />}
    </div>
  );
}

export function TrustStrip({ items, className }: TrustStripProps) {
  const reduced = useReducedMotion();
  const track = [...items, ...items];

  return (
    <div className={cn("relative z-[2]", trustBarShell, className)}>
      <div className="relative overflow-hidden py-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black/80 to-transparent sm:w-24"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black/80 to-transparent sm:w-24"
        />

        {reduced ? (
          <div className="flex flex-wrap items-center justify-center gap-y-3 px-6">
            {items.map((item, i) => (
              <ModuleItem key={item} label={item} showDivider={i < items.length - 1} />
            ))}
          </div>
        ) : (
          <div
            className="group flex w-max animate-marquee [animation-duration:42s] hover:[animation-play-state:paused]"
            aria-label="UPXL modules"
          >
            {track.map((item, i) => (
              <ModuleItem
                key={`${item}-${i}`}
                label={item}
                showDivider={i < track.length - 1}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
