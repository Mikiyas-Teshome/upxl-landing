"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ExportButtonInner() {
  const searchParams = useSearchParams();
  const params = new URLSearchParams();

  const filterKeys = ["q", "niche", "source", "profile", "status", "from", "to"] as const;
  for (const key of filterKeys) {
    const value = searchParams.get(key);
    if (value) params.set(key, value);
  }

  const href = params.toString()
    ? `/api/internal/export?${params.toString()}`
    : "/api/internal/export";

  return (
    <a href={href} className="internal-btn-ghost internal-btn-export" download>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
      Export CSV
    </a>
  );
}

export function ExportButton() {
  return (
    <Suspense fallback={null}>
      <ExportButtonInner />
    </Suspense>
  );
}
