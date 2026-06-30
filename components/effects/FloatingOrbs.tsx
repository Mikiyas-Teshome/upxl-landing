"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type FloatingOrbsProps = {
  className?: string;
};

export function FloatingOrbs({ className }: FloatingOrbsProps) {
  const reduced = useReducedMotion();

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className={cn(
          "absolute -left-[150px] -top-[120px] h-[600px] w-[600px] rounded-full",
          !reduced && "animate-drift-1",
        )}
        style={{
          background: "radial-gradient(circle, rgba(21,128,61,0.09) 0%, transparent 70%)",
        }}
      />
      <div
        className={cn(
          "absolute -bottom-[100px] -right-[100px] h-[500px] w-[500px] rounded-full",
          !reduced && "animate-drift-2",
        )}
        style={{
          background: "radial-gradient(circle, rgba(61,158,255,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        className={cn(
          "absolute right-[35%] top-[40%] h-[300px] w-[300px] rounded-full",
          !reduced && "animate-drift-3",
        )}
        style={{
          background: "radial-gradient(circle, rgba(155,109,255,0.05) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
