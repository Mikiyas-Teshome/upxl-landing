"use client";

import { Reveal } from "@/components/motion/Reveal";
import { TESTIMONIALS } from "@/lib/landing/content";

const TRACK = [...TESTIMONIALS, ...TESTIMONIALS];

function TestimonialCard({
  quote,
  initials,
  name,
  role,
}: (typeof TESTIMONIALS)[number]) {
  return (
    <article
      data-interactive
      className="w-80 shrink-0 rounded-[10px] border border-border bg-bg p-6 transition-colors duration-250 hover:border-primary/30"
    >
      <div className="mb-3 text-[13px] tracking-[2px] text-review">★★★★★</div>
      <p className="mb-4 text-[13px] italic leading-relaxed text-text-secondary">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex items-center gap-2.5">
        <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-primary-muted font-display text-[13px] font-extrabold text-primary">
          {initials}
        </div>
        <div>
          <div className="font-display text-[13px] font-bold text-text">{name}</div>
          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.05em] text-text-muted">
            {role}
          </div>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsMarquee() {
  return (
    <section
      aria-label="Testimonials"
      className="relative z-[2] overflow-hidden border-y border-border bg-surface py-20"
    >
      <Reveal>
        <p className="mb-10 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-primary">
          — What beta testers are saying
        </p>
      </Reveal>

      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent"
        />

        <div className="group flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]">
          {TRACK.map((t, i) => (
            <TestimonialCard key={`${t.initials}-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
