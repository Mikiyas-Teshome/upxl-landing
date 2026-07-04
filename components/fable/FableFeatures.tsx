import { FEATURES } from "@/lib/fable/content";

import { FeatureCard } from "./FeatureCard";
import { Reveal } from "./Reveal";

export function FableFeatures() {
  return (
    <section id="features" className="fable-section">
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker">The system</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="fable-h2">Six modules. One Upwork Chrome extension loop.</h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="fable-sec-sub">
            Six modules that feed each other data — every contract you win makes UPXL smarter about
            what wins for <em>you</em> on Upwork.
          </p>
        </Reveal>
        <div className="fable-feat-grid">
          {FEATURES.map((feat, i) => (
            <FeatureCard key={feat.title} feature={feat} delay={i % 3 === 0 ? 0 : (i % 3) as 1 | 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
