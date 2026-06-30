"use client";

import { useState } from "react";

import { ScrollReveal } from "@/components/presentation/ScrollReveal";
import { PRODUCT_MODULES, type ModuleBadge } from "@/lib/presentation/content";

const BADGE_CLASS: Record<ModuleBadge, string> = {
  new: "badge-new",
  kill: "badge-kill",
  core: "badge-core",
  moat: "badge-moat",
};

const BADGE_LABEL: Record<ModuleBadge, string> = {
  new: "NEW",
  kill: "Killer",
  core: "Core",
  moat: "Moat",
};

function ModuleCard({
  module,
  open,
  onToggle,
}: {
  module: (typeof PRODUCT_MODULES)[number];
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`module-card${open ? " open" : ""}`}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={open}
    >
      <div className="module-header">
        <div className="module-icon" style={{ background: module.iconBg }}>
          {module.icon}
        </div>
        <span className="module-title">{module.title}</span>
        <span className={`module-badge ${BADGE_CLASS[module.badge]}`}>
          {BADGE_LABEL[module.badge]}
        </span>
        <span className="module-chevron">▼</span>
      </div>
      <div className="module-body">
        <div className="module-body-inner">
          {module.features.map((feature) => (
            <div key={feature} className="module-feature">
              {feature}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductModules() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="features">
      <ScrollReveal>
        <div className="section-label">Product Modules</div>
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="section-title">
          9 modules.
          <br />
          One platform.
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="section-sub">Click any module to see the full feature breakdown.</p>
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <div className="modules-grid">
          {PRODUCT_MODULES.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              open={openId === module.id}
              onToggle={() =>
                setOpenId((prev) => (prev === module.id ? null : module.id))
              }
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
