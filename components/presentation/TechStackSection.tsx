import { ScrollReveal } from "@/components/presentation/ScrollReveal";
import { TECH_STACK } from "@/lib/presentation/content";

export function TechStackSection() {
  return (
    <section id="stack">
      <ScrollReveal>
        <div className="section-label">Architecture</div>
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="section-title">
          Built with the
          <br />
          right tools.
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="section-sub">Your team already knows this stack. Ship fast, scale easy.</p>
      </ScrollReveal>

      {TECH_STACK.map((row, rowIndex) => (
        <ScrollReveal key={rowIndex} delay={0.15 + rowIndex * 0.05}>
          <div className="tech-grid">
            {row.map((tech) => (
              <div key={tech.name} className="tech-card">
                <div className="tech-layer">{tech.layer}</div>
                <div className="tech-name">{tech.name}</div>
                <div className="tech-sub">{tech.sub}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      ))}
    </section>
  );
}
