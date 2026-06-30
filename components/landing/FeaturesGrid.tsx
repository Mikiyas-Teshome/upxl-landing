"use client";

import { FeatureCard } from "@/components/landing/FeatureCard";
import { SectionHeading } from "@/components/landing/layout/SectionHeading";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";
import { FEATURES } from "@/lib/constants";

export function FeaturesGrid() {
  return (
    <section
      id="features"
      className="relative z-[2] overflow-hidden border-y border-border bg-surface px-8 py-24 lg:px-20 lg:py-30"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[200px] -top-[200px] h-[600px] w-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(21,128,61,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            tag="— The System"
            title="9 modules. One operating system."
            description="Every tool a serious Upwork freelancer needs — connected, intelligent, and working together."
            centered
          />
        </Reveal>

        <RevealStagger className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <RevealItem key={feature.name}>
              <FeatureCard feature={feature} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
