"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

import { NICHE_OPTIONS, WAITLIST_SOURCES } from "@/lib/waitlist/options";

function FilterSelect({
  name,
  value,
  onChange,
  children,
}: {
  name: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <span className="internal-filter-select-wrap">
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="internal-filter-select"
      >
        {children}
      </select>
    </span>
  );
}

export function SignupsFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const update = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`/internal?${params.toString()}`);
  };

  return (
    <div className="internal-filters-panel">
      <form
        className="internal-filters"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const q = String(fd.get("q") ?? "");
        update("q", q);
      }}
    >
      <input
        name="q"
        type="search"
        placeholder="Search email or name…"
        defaultValue={searchParams.get("q") ?? ""}
        className="internal-filter-input"
      />
      <FilterSelect
        name="niche"
        value={searchParams.get("niche") ?? ""}
        onChange={(value) => update("niche", value)}
      >
        <option value="">All niches</option>
        {NICHE_OPTIONS.map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </FilterSelect>
      <FilterSelect
        name="source"
        value={searchParams.get("source") ?? ""}
        onChange={(value) => update("source", value)}
      >
        <option value="">All sources</option>
        {WAITLIST_SOURCES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </FilterSelect>
      <FilterSelect
        name="profile"
        value={searchParams.get("profile") ?? ""}
        onChange={(value) => update("profile", value)}
      >
        <option value="">All profiles</option>
        <option value="complete">Complete</option>
        <option value="incomplete">Incomplete</option>
      </FilterSelect>
      <FilterSelect
        name="status"
        value={searchParams.get("status") ?? ""}
        onChange={(value) => update("status", value)}
      >
        <option value="">All statuses</option>
        <option value="waitlist">Waitlist</option>
        <option value="invited">Invited</option>
        <option value="converted">Converted</option>
      </FilterSelect>
      <button type="submit" className="internal-btn internal-btn-sm">
        Search
      </button>
    </form>
    </div>
  );
}
