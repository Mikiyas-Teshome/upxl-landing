"use client";

import { useState } from "react";

import { SHOWCASE_FEATURES } from "@/lib/fable/content";

import { Reveal } from "./Reveal";
import { ShowcaseCarousel } from "./ShowcaseCarousel";

export function FableProductShowcase() {
  const [active, setActive] = useState<(typeof SHOWCASE_FEATURES)[number]["id"]>(
    SHOWCASE_FEATURES[0].id,
  );

  const activeFeature = SHOWCASE_FEATURES.find((f) => f.id === active) ?? SHOWCASE_FEATURES[0];

  return (
    <section id="product" className="fable-section">
      <div className="fable-wrap">
        <Reveal>
          <p className="fable-kicker">Chrome extension</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="fable-h2">The Upwork Chrome extension — live in production</h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="fable-sec-sub">
            Real screens from the UPXL Chrome extension running inside Upwork — smart feed, client
            vetting, proposals, CRM, chat assist, and analytics. Click a feature to explore the full
            flow.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div className="fable-show-tabs" role="tablist" aria-label="Product features">
            {SHOWCASE_FEATURES.map((feature) => (
              <button
                key={feature.id}
                type="button"
                role="tab"
                aria-selected={active === feature.id}
                className={`fable-show-tab${active === feature.id ? " active" : ""}`}
                onClick={() => setActive(feature.id)}
              >
                {feature.label}
                {feature.slides.length > 1 && (
                  <span className="fable-show-tab-count">{feature.slides.length}</span>
                )}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={4}>
          <div className="fable-show-viewport">
            {SHOWCASE_FEATURES.map((feature) => (
              <ShowcaseCarousel
                key={feature.id}
                slides={feature.slides}
                featureLabel={feature.label}
                tagline={feature.tagline}
                url={feature.url}
                active={active === feature.id}
              />
            ))}
          </div>
        </Reveal>
        <Reveal>
          <p className="fable-show-cap">
            From <b>{activeFeature.label}</b> to the full loop — UPXL is a shipped extension, not a
            slide deck. <b>{SHOWCASE_FEATURES.length} modules</b>, one system.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
