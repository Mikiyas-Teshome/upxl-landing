import { SectionHeading } from "@/components/landing/layout/SectionHeading";
import { SectionShell } from "@/components/landing/layout/SectionShell";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";
import { HOW_IT_WORKS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <SectionShell id="how">
      <Reveal>
        <SectionHeading tag="— How It Works" title="Up and running in 5 minutes." centered />
      </Reveal>

      <RevealStagger className="relative mt-16 grid gap-10 lg:grid-cols-3 lg:gap-0">
        <div
          aria-hidden
          className="pointer-events-none absolute top-7 hidden h-px lg:block"
          style={{
            left: "16.67%",
            right: "16.67%",
            background:
              "linear-gradient(90deg, var(--color-primary), rgba(61,158,255,0.5), var(--color-primary))",
            opacity: 0.4,
          }}
        />

        {HOW_IT_WORKS.map((step) => (
          <RevealItem key={step.step} className="relative px-0 text-center lg:px-8">
            <div className="relative z-[1] mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-primary bg-surface shadow-[0_0_0_8px_var(--color-bg)]">
              <span className="font-display text-lg font-extrabold text-primary">
                {step.step}
              </span>
            </div>
            <h3 className="mb-3 font-display text-lg font-bold text-text">{step.title}</h3>
            <p className="text-sm leading-relaxed text-text-secondary">{step.description}</p>
          </RevealItem>
        ))}
      </RevealStagger>
    </SectionShell>
  );
}
