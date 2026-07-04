import { ENTITY_FACTS } from "@/lib/fable/aeo";

import { Reveal } from "./Reveal";

export function FableEntityFacts() {
  return (
    <section className="fable-section fable-aeo-facts-section" aria-labelledby="entity-facts-heading">
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker">About UPXL</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 id="entity-facts-heading" className="fable-h2 fable-h2-sm">
            UPXL at a glance
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <dl className="fable-aeo-facts">
            {ENTITY_FACTS.map((fact) => (
              <div key={fact.term} className="fable-aeo-fact">
                <dt>{fact.term}</dt>
                <dd>{fact.definition}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
