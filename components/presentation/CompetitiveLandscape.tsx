import { ScrollReveal } from "@/components/presentation/ScrollReveal";
import {
  COMPETITOR_COLUMNS,
  COMPETITORS,
  type CompetitorRow,
} from "@/lib/presentation/content";

function CellIcon({ type, label }: { type: CompetitorRow["cells"][number]; label?: string }) {
  if (type === "tick") return <span className="tick">✓</span>;
  if (type === "cross") return <span className="cross">✗</span>;
  return <span className="partial">{label ?? "partial"}</span>;
}

export function CompetitiveLandscape() {
  return (
    <section id="problem">
      <ScrollReveal>
        <div className="section-label">Competitive Landscape</div>
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="section-title">
          Every competitor
          <br />
          leaves a gap.
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="section-sub">
          GigRadar is the closest thing — but it costs $470/mo, targets agencies only,
          carries a ban risk from bot-bidding, and has no CRM. The $49/mo slot for serious
          solo freelancers is wide open.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <div style={{ overflowX: "auto" }}>
          <table className="comp-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Price</th>
                {COMPETITOR_COLUMNS.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPETITORS.map((row) => (
                <tr key={row.name} className={row.isUpxl ? "upxl-row" : undefined}>
                  <td>
                    <span className="comp-name">{row.name}</span>
                  </td>
                  <td>
                    <span className="comp-price">{row.price}</span>
                  </td>
                  {row.cells.map((cell, i) => (
                    <td key={COMPETITOR_COLUMNS[i]}>
                      <CellIcon
                        type={cell}
                        label={cell === "partial" ? row.partialLabel : undefined}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ScrollReveal>
    </section>
  );
}
