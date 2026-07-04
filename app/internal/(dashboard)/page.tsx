import { Suspense } from "react";

import { DashboardCharts } from "@/components/internal/DashboardCharts";
import { KpiCards } from "@/components/internal/KpiCards";
import { getDashboardStats, getSignups } from "@/lib/internal/queries";

import { SignupsFilters } from "@/components/internal/SignupsFilters";
import { SignupsTable } from "@/components/internal/SignupsTable";

type PageProps = {
  searchParams: Promise<{
    q?: string;
    niche?: string;
    source?: string;
    profile?: string;
    status?: string;
    from?: string;
    to?: string;
    page?: string;
  }>;
};

export default async function InternalDashboardPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const filterParams = new URLSearchParams();
  if (params.q) filterParams.set("q", params.q);
  if (params.niche) filterParams.set("niche", params.niche);
  if (params.source) filterParams.set("source", params.source);
  if (params.profile) filterParams.set("profile", params.profile);
  if (params.status) filterParams.set("status", params.status);
  if (params.from) filterParams.set("from", params.from);
  if (params.to) filterParams.set("to", params.to);
  const queryString = filterParams.toString();

  const [stats, signupsData] = await Promise.all([
    getDashboardStats(),
    getSignups({
      q: params.q,
      niche: params.niche,
      source: params.source,
      profile: params.profile,
      status: params.status,
      from: params.from,
      to: params.to,
      page,
    }),
  ]);

  return (
    <div className="internal-dashboard">
      <div className="internal-page-head">
        <div>
          <p className="internal-kicker">Waitlist admin</p>
          <h1>Dashboard</h1>
          <p>Live signups from the landing page — internal only.</p>
        </div>
        <div className="internal-live-badge">
          <span className="internal-live-dot" />
          Live
        </div>
      </div>

      <KpiCards stats={stats} />
      <DashboardCharts stats={stats} />

      <section className="internal-table-section">
        <header className="internal-section-head">
          <div>
            <p className="internal-chart-label">Signups</p>
            <h2 className="internal-section-title">All members</h2>
          </div>
        </header>
        <Suspense fallback={<div className="internal-filters">Loading filters…</div>}>
          <SignupsFilters />
        </Suspense>
        <SignupsTable
          signups={signupsData.signups}
          page={signupsData.page}
          totalPages={signupsData.totalPages}
          total={signupsData.total}
          queryString={queryString}
        />
      </section>
    </div>
  );
}
