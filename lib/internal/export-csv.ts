import type { WaitlistExportRow } from "@/lib/internal/queries";

const CSV_HEADERS = [
  "Email",
  "Name",
  "Niche",
  "Earnings",
  "Pain Point",
  "Referral",
  "Upwork URL",
  "Source",
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "Profile Complete",
  "Status",
  "Joined",
] as const;

function escapeCsvCell(value: string): string {
  if (value.includes('"') || value.includes(",") || value.includes("\n") || value.includes("\r")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function formatJoined(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function rowToCells(row: WaitlistExportRow): string[] {
  return [
    row.email,
    row.name ?? "",
    row.niche ?? "",
    row.earningsBand ?? "",
    row.painPoint ?? "",
    row.referralSource ?? "",
    row.upworkUrl ?? "",
    row.source,
    row.utmSource ?? "",
    row.utmMedium ?? "",
    row.utmCampaign ?? "",
    row.profileCompletedAt ? "Yes" : "No",
    row.status,
    formatJoined(row.createdAt),
  ];
}

export function buildWaitlistCsv(rows: WaitlistExportRow[]): string {
  const lines = [
    CSV_HEADERS.join(","),
    ...rows.map((row) => rowToCells(row).map(escapeCsvCell).join(",")),
  ];
  return `\uFEFF${lines.join("\r\n")}`;
}

export function waitlistExportFilename(): string {
  const date = new Date().toISOString().slice(0, 10);
  return `upxl-waitlist-${date}.csv`;
}
