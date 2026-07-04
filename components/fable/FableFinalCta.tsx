import { WAITLIST } from "@/lib/fable/content";

import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export function FableFinalCta() {
  return (
    <section className="fable-cta" id="waitlist">
      <div className="fable-cta-bg" aria-hidden>
        <div className="fable-cta-logo fable-cta-logo-center" />
        <div className="fable-cta-logo fable-cta-logo-left" />
        <div className="fable-cta-logo fable-cta-logo-right" />
        <div className="glow-center" />
        <div className="glow-center glow-accent" />
        <div className="fable-cta-vignette" />
      </div>
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker center">Closed beta</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="fable-h2">
            Make Upwork <span className="grad">winnable.</span>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="fable-sec-sub">{WAITLIST.ctaDescription}</p>
        </Reveal>
        <Reveal delay={3}>
              <WaitlistForm
                id="waitlist-cta"
                source="cta"
                buttonLabel="Join the waitlist"
            note={
              <>
                <b>{WAITLIST.offer}</b> · {WAITLIST.noteSuffix}
              </>
            }
          />
        </Reveal>
      </div>
    </section>
  );
}
