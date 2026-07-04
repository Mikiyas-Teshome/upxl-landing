import type { DashboardStats } from "@/lib/internal/queries";

type DashboardChartsProps = {
  stats: DashboardStats;
};

const SOURCE_COLORS: Record<string, string> = {
  hero: "#4ade80",
  cta: "#a3e635",
  nav: "#fbbf24",
};

function SignupTrendChart({ data }: { data: DashboardStats["dailyTrend"] }) {
  const width = 560;
  const height = 132;
  const padX = 8;
  const padY = 12;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;
  const max = Math.max(...data.map((d) => d.count), 1);

  const points = data.map((d, i) => {
    const x = padX + (i / Math.max(data.length - 1, 1)) * chartW;
    const y = padY + chartH - (d.count / max) * chartH;
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1]?.x ?? padX},${padY + chartH} L${points[0]?.x ?? padX},${padY + chartH} Z`;

  const labelIndices = [0, Math.floor(data.length / 2), data.length - 1];

  return (
    <div className="internal-chart internal-chart-trend">
      <svg viewBox={`0 0 ${width} ${height}`} className="internal-chart-svg" role="img" aria-label="Signup trend last 30 days">
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--internal-accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--internal-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((pct) => (
          <line
            key={pct}
            x1={padX}
            y1={padY + chartH * pct}
            x2={width - padX}
            y2={padY + chartH * pct}
            className="internal-chart-gridline"
          />
        ))}
        <path d={areaPath} fill="url(#trendFill)" />
        <path d={linePath} className="internal-chart-line" fill="none" />
        {points.map((p, i) => (
          <circle key={p.date} cx={p.x} cy={p.y} r={data.length > 20 ? 2 : 3} className="internal-chart-dot" />
        ))}
      </svg>
      <div className="internal-chart-labels">
        {labelIndices.map((i) => (
          <span key={data[i]?.date ?? i}>{data[i]?.label}</span>
        ))}
      </div>
    </div>
  );
}

function ProfileDonut({ completed, incomplete }: { completed: number; incomplete: number }) {
  const total = completed + incomplete;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const r = 52;
  const c = 2 * Math.PI * r;
  const completedLen = total > 0 ? (completed / total) * c : 0;

  return (
    <div className="internal-donut-wrap">
      <div className="internal-donut-chart">
        <svg viewBox="0 0 140 140" className="internal-donut-svg" role="img" aria-label={`${pct}% profiles completed`}>
          <circle cx="70" cy="70" r={r} className="internal-donut-track" />
          <circle
            cx="70"
            cy="70"
            r={r}
            className="internal-donut-fill"
            strokeDasharray={`${completedLen} ${c - completedLen}`}
            transform="rotate(-90 70 70)"
          />
        </svg>
        <div className="internal-donut-center">
          <span className="internal-donut-pct">{pct}%</span>
          <span className="internal-donut-sub">complete</span>
        </div>
      </div>
      <div className="internal-donut-legend">
        <span><i className="internal-legend-dot internal-legend-dot-ok" />{completed} complete</span>
        <span><i className="internal-legend-dot" />{incomplete} incomplete</span>
      </div>
    </div>
  );
}

function SourceChart({ data }: { data: DashboardStats["bySource"] }) {
  const max = Math.max(...data.map((d) => d.count), 1);
  const total = data.reduce((s, d) => s + d.count, 0);

  return (
    <div className="internal-vbars">
      {data.map((row) => (
        <div key={row.source} className="internal-vbar-col">
          <div className="internal-vbar-track">
            <div
              className="internal-vbar-fill"
              style={{
                height: `${(row.count / max) * 100}%`,
                background: SOURCE_COLORS[row.source] ?? "var(--internal-accent)",
              }}
            />
          </div>
          <span className="internal-vbar-val">{row.count}</span>
          <span className="internal-vbar-lab">{row.source}</span>
          <span className="internal-vbar-pct">{total > 0 ? Math.round((row.count / total) * 100) : 0}%</span>
        </div>
      ))}
    </div>
  );
}

function NicheChart({ data }: { data: DashboardStats["byNiche"] }) {
  const max = Math.max(...data.map((d) => d.count), 1);

  if (data.length === 0) {
    return <p className="internal-chart-empty">No niche data yet.</p>;
  }

  return (
    <div className="internal-niche-bars">
      {data.map((row) => (
        <div key={row.niche} className="internal-niche-row">
          <span className="internal-niche-name" title={row.niche}>
            {row.niche}
          </span>
          <div className="internal-niche-track">
            <i style={{ width: `${(row.count / max) * 100}%` }} />
          </div>
          <b>{row.count}</b>
        </div>
      ))}
    </div>
  );
}

function First500Card({ total }: { total: number }) {
  const pct = Math.min(100, (total / 500) * 100);
  const remaining = Math.max(0, 500 - total);
  const r = 44;
  const c = 2 * Math.PI * r;
  const filledLen = (pct / 100) * c;
  const strokeLen = total > 0 && filledLen < c * 0.012 ? c * 0.012 : filledLen;

  return (
    <div className="internal-goal-card">
      <div className="internal-goal-ring-wrap">
        <svg viewBox="0 0 112 112" className="internal-goal-svg" role="img" aria-label={`${total} of 500 waitlist spots filled`}>
          <circle cx="56" cy="56" r={r} className="internal-goal-track" />
          <circle
            cx="56"
            cy="56"
            r={r}
            className="internal-goal-fill"
            strokeDasharray={`${strokeLen} ${c - strokeLen}`}
            transform="rotate(-90 56 56)"
          />
        </svg>
        <div className="internal-goal-center">
          <span className="internal-goal-num">{total}</span>
          <span className="internal-goal-of">of 500</span>
        </div>
      </div>
      <div className="internal-goal-copy">
        <p className="internal-goal-title">First 500 offer</p>
        <p className="internal-goal-sub">
          <strong>{remaining}</strong> spots left for 6 months free
        </p>
      </div>
    </div>
  );
}

export function DashboardCharts({ stats }: DashboardChartsProps) {
  const trendTotal = stats.dailyTrend.reduce((s, d) => s + d.count, 0);

  return (
    <div className="internal-charts">
      <article className="internal-chart-card internal-chart-card-wide">
        <header className="internal-chart-head">
          <div>
            <p className="internal-chart-label">Signup trend</p>
            <p className="internal-chart-title">Last 30 days</p>
          </div>
          <span className="internal-chart-badge">+{trendTotal} signups</span>
        </header>
        <div className="internal-chart-body">
          <SignupTrendChart data={stats.dailyTrend} />
        </div>
      </article>

      <article className="internal-chart-card">
        <header className="internal-chart-head">
          <div>
            <p className="internal-chart-label">Profile completion</p>
            <p className="internal-chart-title">Modal uptake</p>
          </div>
        </header>
        <div className="internal-chart-body">
          <ProfileDonut completed={stats.profilesCompleted} incomplete={stats.profilesIncomplete} />
        </div>
      </article>

      <article className="internal-chart-card">
        <header className="internal-chart-head">
          <div>
            <p className="internal-chart-label">By source</p>
            <p className="internal-chart-title">Hero · CTA · Nav</p>
          </div>
        </header>
        <div className="internal-chart-body">
          <SourceChart data={stats.bySource} />
        </div>
      </article>

      <article className="internal-chart-card">
        <header className="internal-chart-head">
          <div>
            <p className="internal-chart-label">Top niches</p>
            <p className="internal-chart-title">Completed profiles</p>
          </div>
        </header>
        <div className="internal-chart-body">
          <NicheChart data={stats.byNiche} />
        </div>
      </article>

      <article className="internal-chart-card internal-chart-card-accent">
        <header className="internal-chart-head">
          <div>
            <p className="internal-chart-label">Launch goal</p>
            <p className="internal-chart-title">Waitlist cap</p>
          </div>
        </header>
        <div className="internal-chart-body">
          <First500Card total={stats.total} />
        </div>
      </article>
    </div>
  );
}
