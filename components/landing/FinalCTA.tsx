"use client";

import { useWaitlist } from "@/components/landing/WaitlistProvider";
import { Reveal } from "@/components/motion/Reveal";
import { WaitlistForm } from "@/components/ui/WaitlistForm";
import { WAITLIST } from "@/lib/constants";
import { OFFER_CHIPS } from "@/lib/landing/content";

export function FinalCTA() {
  const { count, onSignup } = useWaitlist();

  return (
    <section
      id="waitlist"
      className="relative z-[2] overflow-hidden px-8 py-32 text-center lg:px-20 lg:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `
            linear-gradient(var(--color-border) 1px, transparent 1px),
            linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 60% at 50% 50%, black, transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: "radial-gradient(circle, rgba(21,128,61,0.09) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[600px]">
        <Reveal>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/22 bg-primary/10 px-[18px] py-1.5 font-mono text-[11px] tracking-wide text-primary">
            <span className="h-1.5 w-1.5 animate-live-pulse rounded-full bg-primary" />
            {count} freelancers on the waitlist
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mb-5 font-display text-[clamp(2.125rem,5.5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-text">
            Your Upwork system
            <br />
            starts <em className="text-primary not-italic">here.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mb-10 text-[17px] leading-relaxed text-text-secondary">
            Join the waitlist for early access. Beta is completely free.
            <br />
            {WAITLIST.betaOffer.split(" get ")[0]} get{" "}
            <strong className="text-primary">6 months free</strong> when we launch.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mb-10 flex flex-wrap justify-center gap-2.5">
            {OFFER_CHIPS.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] text-text-secondary"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {chip}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <WaitlistForm
            className="mx-auto max-w-[480px]"
            inputId="cta-waitlist-email"
            buttonLabel="Join Waitlist →"
            onSuccess={onSignup}
          />
          <p className="mt-3.5 font-mono text-[11px] text-text-muted">
            No spam. Unsubscribe anytime.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
