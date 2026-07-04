import { AFTER_METRICS, BEFORE_METRICS } from "@/lib/fable/content";

import { Reveal } from "./Reveal";

export function FableBeforeAfter() {
  return (
    <section className="fable-ba fable-section" id="results">
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker">The outcome</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="fable-h2">The same skills. A completely different business.</h2>
        </Reveal>
        <div className="fable-ba-grid">
          <Reveal delay={2} className="fable-ba-col fable-ba-before">
            <span className="fable-ba-tag">Without a system</span>
            {BEFORE_METRICS.map((row) => (
              <div key={row.label} className="fable-ba-row">
                <span className="m">{row.label}</span>
                <span className="v">{row.value}</span>
              </div>
            ))}
          </Reveal>
          <Reveal delay={3} className="fable-ba-col fable-ba-after">
            <span className="fable-ba-tag">With UPXL</span>
            {AFTER_METRICS.map((row) => (
              <div key={row.label} className="fable-ba-row">
                <span className="m">{row.label}</span>
                <span className="v">{row.value}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
