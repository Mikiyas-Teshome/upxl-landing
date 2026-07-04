import { COMPLIANCE_LEAD, COMPLIANCE_PILLARS, UPWORK_POLICY_URL } from "@/lib/fable/content";

import { Reveal } from "./Reveal";

export function FableCompliance() {
  return (
    <section id="compliance" className="fable-section fable-compliance">
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker">Upwork ToS</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="fable-h2">
            The Upwork OS built so you decide and send
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="fable-sec-sub fable-compliance-lead">{COMPLIANCE_LEAD}</p>
        </Reveal>
        <div className="fable-compliance-grid">
          {COMPLIANCE_PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={(i % 3) as 0 | 1 | 2}>
              <article className="fable-compliance-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={3}>
          <p className="fable-compliance-source">
            Grounded in{" "}
            <a href={UPWORK_POLICY_URL} target="_blank" rel="noopener noreferrer">
              Upwork&apos;s official guidance on bots and automation
            </a>
            : unapproved tools that automate interactions can lead to account restrictions. UPXL is
            designed for the compliant path — prepare, review, submit manually.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
