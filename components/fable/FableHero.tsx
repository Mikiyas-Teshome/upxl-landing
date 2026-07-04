import { WAITLIST } from "@/lib/fable/content";

import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";
import { HeroMockup } from "./HeroMockup";

export function FableHero() {
  return (
    <header className="fable-hero">
      <div className="fable-orb fable-orb-1" />
      <div className="fable-orb fable-orb-2" />
      <div className="fable-wrap">
        <div className="fable-hero-grid">
          <div>
            <Reveal>
              <span className="fable-badge">
                <span className="dot" />
                Closed beta — launching soon
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h1>
                The Upwork <span className="grad">Chrome Extension</span> &amp; Operating System
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="sub">
                Stop guessing. UPXL is the Upwork Chrome extension that replaces spreadsheets,
                ChatGPT tabs, and gut feel with one intelligent system —{" "}
                <strong>
                  vet every client, write proposals in your voice, and track every deal to Won.
                </strong>
              </p>
            </Reveal>
            <Reveal delay={3}>
              <WaitlistForm
                id="waitlist-hero"
                note={
                  <>
                    <b>{WAITLIST.offer}</b> · {WAITLIST.noteSuffix}
                  </>
                }
              />
            </Reveal>
          </div>
          <Reveal delay={3}>
            <HeroMockup />
          </Reveal>
        </div>
      </div>
    </header>
  );
}
