import { auth } from "@/auth";
import { buildWaitlistCsv, waitlistExportFilename } from "@/lib/internal/export-csv";
import { getSignupsForExport, type SignupFilters } from "@/lib/internal/queries";

function parseFilters(searchParams: URLSearchParams): SignupFilters {
  return {
    q: searchParams.get("q") ?? undefined,
    niche: searchParams.get("niche") ?? undefined,
    source: searchParams.get("source") ?? undefined,
    profile: searchParams.get("profile") ?? undefined,
    status: searchParams.get("status") ?? undefined,
    from: searchParams.get("from") ?? undefined,
    to: searchParams.get("to") ?? undefined,
  };
}

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const rows = await getSignupsForExport(parseFilters(searchParams));
  const csv = buildWaitlistCsv(rows);
  const filename = waitlistExportFilename();

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
