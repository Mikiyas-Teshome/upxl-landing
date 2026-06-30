import { ScrollReveal } from "@/components/presentation/ScrollReveal";
import { PRICING_TIERS } from "@/lib/presentation/content";

export function PricingSection() {
  return (
    <section id="pricing">
      <ScrollReveal>
        <div className="section-label">Pricing</div>
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="section-title">
          10× more features.
          <br />
          Half the price.
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="section-sub">
          GigRadar charges $470/mo and still has no CRM. UPXL gives solo freelancers
          everything they need at $49/mo — with a free tier to hook them first.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <div className="pricing-grid">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={`pricing-card${tier.featured ? " featured" : ""}`}
            >
              {tier.featured && <div className="featured-badge">Most Popular</div>}
              <div className="pricing-tier">{tier.tier}</div>
              <div className="pricing-price">
                <sup>$</sup>
                {tier.price}
                {tier.price !== "0" && <sub>/mo</sub>}
              </div>
              <div className="pricing-vs">{tier.vs}</div>
              <ul className="pricing-features">
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
