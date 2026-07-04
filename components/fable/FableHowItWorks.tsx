import { FLOW_STEPS } from "@/lib/fable/content";

import { Reveal } from "./Reveal";

const DELAYS = [0, 1, 2, 3, 4] as const;

export function FableHowItWorks() {
  return (
    <section id="how" className="fable-section">
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker">The loop</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="fable-h2">From job post to paid contract — systemized.</h2>
        </Reveal>
        <div className="fable-flow">
          <div className="fable-flow-line">
            <i />
          </div>
          <div className="fable-flow-grid">
            {FLOW_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={DELAYS[i] ?? 0} className="fable-step">
                <div className="node">{step.step}</div>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
