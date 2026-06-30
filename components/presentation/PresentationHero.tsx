import { ScrollReveal } from "@/components/presentation/ScrollReveal";
import { HERO_STATS } from "@/lib/presentation/content";

export function PresentationHero() {
  return (
    <section id="hero">
      <div className="hero-grid" aria-hidden />
      <div className="hero-glow" aria-hidden />
      <div className="hero-glow2" aria-hidden />

      <div className="hero-eyebrow">The Upwork Operating System</div>
      <h1 className="hero-h1">
        Win more.
        <br />
        <span className="accent">Track everything.</span>
        <br />
        <span className="dim">Close faster.</span>
      </h1>
      <p className="hero-desc">
        UPXL is the all-in-one platform for serious Upwork freelancers — from profile
        optimization and AI proposals to a full CRM, chat assist, and revenue analytics.
        One tool. Complete signal.
      </p>
      <div className="hero-stats">
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className="hero-stat">
            <div className="hero-stat-num">
              {stat.value}
              <span className="mint">{stat.accent}</span>
            </div>
            <div className="hero-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SectionDivider() {
  return <hr className="divider" />;
}
