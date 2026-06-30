"use client";

import { m } from "framer-motion";
import { Star } from "lucide-react";

import { HeroVideoBackground } from "@/components/effects/HeroVideoBackground";
import { TrustStrip } from "@/components/landing/layout/TrustStrip";
import { useWaitlist } from "@/components/landing/WaitlistProvider";
import { CtaLink } from "@/components/ui/CtaLink";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  fadeUpVariants,
  heroHeadline,
  heroSubhead,
  socialProofText,
} from "@/lib/design-system";
import { HERO_MODULE_STRIP } from "@/lib/constants";

export function Hero() {
  const reduced = useReducedMotion();
  const { count } = useWaitlist();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-hero-bg"
    >
      <HeroVideoBackground />

      <div className="relative z-[2] mx-auto flex w-full max-w-[860px] flex-1 flex-col items-center justify-center px-6 pb-24 pt-[4.5rem] text-center lg:px-8 lg:pb-28 lg:pt-24">
        <m.h1
          id="hero-heading"
          custom={0}
          initial={reduced ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
          className={heroHeadline}
        >
          Stop guessing.
          <br />
          Start winning
          <br />
          on Upwork.
        </m.h1>

        <m.p
          custom={1}
          initial={reduced ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
          className={`mt-7 max-w-[32rem] ${heroSubhead}`}
        >
          Vet every client, write proposals in your voice, and run your pipeline — one
          operating system built for freelancers who treat Upwork like a business.
        </m.p>

        <m.div
          custom={2}
          initial={reduced ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
          className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center"
        >
          <CtaLink href="#waitlist" variant="solid">
            Get Early Access
          </CtaLink>
          <CtaLink href="#how" variant="outline">
            How It Works
          </CtaLink>
        </m.div>

        <m.div
          custom={3}
          initial={reduced ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
          className="mt-7 flex items-center gap-2.5"
        >
          <div className="flex items-center gap-[3px]" aria-label="5 star rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-[13px] w-[13px] fill-star text-star"
                strokeWidth={0}
                aria-hidden
              />
            ))}
          </div>
          <p className={socialProofText}>{count}+ freelancers on the waitlist</p>
        </m.div>
      </div>

      <TrustStrip items={HERO_MODULE_STRIP} />
    </section>
  );
}
