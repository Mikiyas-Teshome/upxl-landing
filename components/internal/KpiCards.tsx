import type { DashboardStats } from "@/lib/internal/queries";

type KpiCardsProps = {
  stats: DashboardStats;
};

const KPIS = [
  {
    key: "total",
    label: "Total signups",
    icon: "users",
    getValue: (s: DashboardStats) => String(s.total),
    hint: "All time",
  },
  {
    key: "week",
    label: "Last 7 days",
    icon: "trend",
    getValue: (s: DashboardStats) => String(s.last7Days),
    hint: "New this week",
  },
  {
    key: "profiles",
    label: "Profiles completed",
    icon: "check",
    getValue: (s: DashboardStats) => String(s.profilesCompleted),
    hint: (s: DashboardStats) =>
      s.total > 0 ? `${Math.round((s.profilesCompleted / s.total) * 100)}% completion` : "0% completion",
  },
  {
    key: "niche",
    label: "Top niche",
    icon: "tag",
    getValue: (s: DashboardStats) => s.topNiche ?? "—",
    hint: "Most common",
    small: true,
  },
] as const;

function KpiIcon({ type }: { type: string }) {
  const props = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true as const };

  switch (type) {
    case "users":
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "trend":
      return (
        <svg {...props}>
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      );
    case "check":
      return (
        <svg {...props}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      );
    case "tag":
      return (
        <svg {...props}>
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      );
    default:
      return null;
  }
}

export function KpiCards({ stats }: KpiCardsProps) {
  return (
    <div className="internal-kpi-grid">
      {KPIS.map((kpi) => {
        const hint = typeof kpi.hint === "function" ? kpi.hint(stats) : kpi.hint;
        return (
          <article key={kpi.key} className="internal-kpi-card">
            <div className="internal-kpi-icon">
              <KpiIcon type={kpi.icon} />
            </div>
            <div className="internal-kpi-body">
              <p className="internal-kpi-label">{kpi.label}</p>
              <p className={`internal-kpi-value${"small" in kpi && kpi.small ? " internal-kpi-value-sm" : ""}`}>
                {kpi.getValue(stats)}
              </p>
              <p className="internal-kpi-hint">{hint}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
