import Link from "next/link";

import { ExportButton } from "@/components/internal/ExportButton";
import type { WaitlistSignupRow } from "@/lib/internal/queries";

type SignupsTableProps = {
  signups: WaitlistSignupRow[];
  page: number;
  totalPages: number;
  total: number;
  queryString?: string;
};

function pageHref(page: number, queryString?: string) {
  const params = new URLSearchParams(queryString ?? "");
  params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/internal?${qs}` : `/internal`;
}

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

function sourceClass(source: string) {
  if (source === "hero") return "internal-pill internal-pill-hero";
  if (source === "cta") return "internal-pill internal-pill-cta";
  if (source === "nav") return "internal-pill internal-pill-nav";
  return "internal-pill";
}

function statusClass(status: string) {
  if (status === "converted") return "internal-pill internal-pill-converted";
  if (status === "invited") return "internal-pill internal-pill-invited";
  return "internal-pill";
}

export function SignupsTable({
  signups,
  page,
  totalPages,
  total,
  queryString,
}: SignupsTableProps) {
  return (
    <div className="internal-table-wrap">
      <div className="internal-table-toolbar">
        <p className="internal-table-meta">
          {total} signup{total === 1 ? "" : "s"} · page {page} of {totalPages || 1}
        </p>
        <ExportButton />
      </div>
      <table className="internal-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Name</th>
            <th>Niche</th>
            <th>Earnings</th>
            <th>Source</th>
            <th>Profile</th>
            <th>Status</th>
            <th>Joined</th>
          </tr>
        </thead>
        <tbody>
          {signups.length === 0 ? (
            <tr>
              <td colSpan={8} className="internal-table-empty">
                No signups match these filters.
              </td>
            </tr>
          ) : (
            signups.map((row) => (
              <tr key={row.id} className="internal-table-row">
                <td className="internal-td-email">{row.email}</td>
                <td>{row.name ?? <span className="internal-muted">—</span>}</td>
                <td>{row.niche ?? <span className="internal-muted">—</span>}</td>
                <td>{row.earningsBand ?? <span className="internal-muted">—</span>}</td>
                <td>
                  <span className={sourceClass(row.source)}>{row.source}</span>
                </td>
                <td>
                  <span
                    className={`internal-pill${row.profileCompletedAt ? " internal-pill-ok" : ""}`}
                  >
                    {row.profileCompletedAt ? "Complete" : "Incomplete"}
                  </span>
                </td>
                <td>
                  <span className={statusClass(row.status)}>{row.status}</span>
                </td>
                <td className="internal-td-date">{formatDate(row.createdAt)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="internal-pagination">
          {page > 1 && (
            <Link href={pageHref(page - 1, queryString)} className="internal-btn-ghost">
              Previous
            </Link>
          )}
          {page < totalPages && (
            <Link href={pageHref(page + 1, queryString)} className="internal-btn-ghost">
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
