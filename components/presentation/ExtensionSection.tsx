import { Fragment } from "react";

import { ScrollReveal } from "@/components/presentation/ScrollReveal";
import { CHAT_FLOW, EXTENSION_PAGES } from "@/lib/presentation/content";

export function ExtensionSection() {
  return (
    <section id="extension">
      <ScrollReveal>
        <div className="section-label">Chrome Extension</div>
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="section-title">
          6 pages.
          <br />
          Total coverage.
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="section-sub">
          The extension is the data layer. It silently observes every Upwork page
          and feeds your CRM automatically — no manual entry, ever.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <div className="flow-diagram">
          {CHAT_FLOW.map((node, i) => (
            <Fragment key={node.label}>
              {i > 0 && <div className="flow-arrow">→</div>}
              <div
                className={`flow-node${"highlight" in node && node.highlight ? " hl" : ""}`}
              >
                <div className="flow-node-label">{node.label}</div>
                <div className="flow-node-val">{node.value}</div>
              </div>
            </Fragment>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="ext-grid">
          {EXTENSION_PAGES.map((ext) => (
            <div key={ext.url} className="ext-card">
              <span className={`ext-status status-${ext.status}`}>
                {ext.status === "built" ? "✓ Built" : "New"}
              </span>
              <div className="ext-page">{ext.page}</div>
              <div className="ext-url">{ext.url}</div>
              <div className="ext-desc">{ext.desc}</div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
