import { ScrollReveal } from "@/components/presentation/ScrollReveal";
import { ROADMAP_PHASES } from "@/lib/presentation/content";

export function RoadmapSection() {
  return (
    <section id="roadmap">
      <ScrollReveal>
        <div className="section-label">Build Phases</div>
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="section-title">Ship in 13 weeks.</h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="section-sub">Phase 1 gets you to a paying MVP. Each phase adds a moat.</p>
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <div className="roadmap">
          {ROADMAP_PHASES.map((phase) => (
            <div key={phase.title} className={`phase ${phase.className}`}>
              <div className="phase-num">{phase.phase}</div>
              <div className="phase-title">{phase.title}</div>
              <div className="phase-items">
                {phase.items.map((item) => (
                  <span key={item}>
                    {item}
                    <br />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

export function PresentationFooter() {
  return (
    <footer>
      <div className="footer-logo">UPXL</div>
      <div className="footer-sub">
        The Upwork Operating System · Built for serious freelancers
      </div>
    </footer>
  );
}
