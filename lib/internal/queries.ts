import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

const PAGE_SIZE = 25;

export type WaitlistSignupRow = {
  id: string;
  email: string;
  name: string | null;
  niche: string | null;
  earningsBand: string | null;
  source: string;
  profileCompletedAt: Date | null;
  status: string;
  createdAt: Date;
};

export type WaitlistExportRow = {
  email: string;
  name: string | null;
  niche: string | null;
  earningsBand: string | null;
  painPoint: string | null;
  referralSource: string | null;
  upworkUrl: string | null;
  source: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  profileCompletedAt: Date | null;
  status: string;
  createdAt: Date;
};

export type DailyTrendPoint = {
  date: string;
  label: string;
  count: number;
};

export type DashboardStats = {
  total: number;
  profilesCompleted: number;
  profilesIncomplete: number;
  last7Days: number;
  topNiche: string | null;
  bySource: { source: string; count: number }[];
  byNiche: { niche: string; count: number }[];
  dailyTrend: DailyTrendPoint[];
};

export type SignupFilters = {
  q?: string;
  niche?: string;
  source?: string;
  profile?: string;
  status?: string;
  from?: string;
  to?: string;
  page?: number;
};

export function buildSignupWhere(filters: SignupFilters): Prisma.WaitlistSignupWhereInput {
  const where: Prisma.WaitlistSignupWhereInput = {};

  if (filters.q) {
    where.OR = [
      { email: { contains: filters.q, mode: "insensitive" } },
      { name: { contains: filters.q, mode: "insensitive" } },
    ];
  }
  if (filters.niche) where.niche = filters.niche;
  if (filters.source) where.source = filters.source;
  if (filters.status) where.status = filters.status;
  if (filters.profile === "complete") where.profileCompletedAt = { not: null };
  if (filters.profile === "incomplete") where.profileCompletedAt = null;
  if (filters.from || filters.to) {
    where.createdAt = {};
    if (filters.from) where.createdAt.gte = new Date(filters.from);
    if (filters.to) {
      const to = new Date(filters.to);
      to.setHours(23, 59, 59, 999);
      where.createdAt.lte = to;
    }
  }

  return where;
}

function buildDailyTrend(dates: Date[], days = 30): DailyTrendPoint[] {
  const buckets = new Map<string, number>();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    buckets.set(d.toISOString().slice(0, 10), 0);
  }

  for (const createdAt of dates) {
    const d = new Date(createdAt);
    d.setHours(0, 0, 0, 0);
    const key = d.toISOString().slice(0, 10);
    if (buckets.has(key)) buckets.set(key, (buckets.get(key) ?? 0) + 1);
  }

  return Array.from(buckets.entries()).map(([date, count]) => ({
    date,
    label: new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(date)),
    count,
  }));
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);
  thirtyDaysAgo.setHours(0, 0, 0, 0);

  const [
    total,
    profilesCompleted,
    last7Days,
    bySourceRaw,
    nicheGroups,
    topNiches,
    recentSignups,
  ] = await Promise.all([
    prisma.waitlistSignup.count(),
    prisma.waitlistSignup.count({ where: { profileCompletedAt: { not: null } } }),
    prisma.waitlistSignup.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
    prisma.waitlistSignup.groupBy({
      by: ["source"],
      _count: { source: true },
      orderBy: { _count: { source: "desc" } },
    }),
    prisma.waitlistSignup.groupBy({
      by: ["niche"],
      where: { niche: { not: null } },
      _count: { niche: true },
      orderBy: { _count: { niche: "desc" } },
      take: 1,
    }),
    prisma.waitlistSignup.groupBy({
      by: ["niche"],
      where: { niche: { not: null } },
      _count: { niche: true },
      orderBy: { _count: { niche: "desc" } },
      take: 5,
    }),
    prisma.waitlistSignup.findMany({
      where: { createdAt: { gte: thirtyDaysAgo } },
      select: { createdAt: true },
    }),
  ]);

  const bySource = bySourceRaw.map((r) => ({
    source: r.source,
    count: r._count.source,
  }));

  const byNiche = topNiches.map((r) => ({
    niche: r.niche ?? "Unknown",
    count: r._count.niche,
  }));

  return {
    total,
    profilesCompleted,
    profilesIncomplete: total - profilesCompleted,
    last7Days,
    topNiche: nicheGroups[0]?.niche ?? null,
    bySource,
    byNiche,
    dailyTrend: buildDailyTrend(recentSignups.map((s) => s.createdAt)),
  };
}

export async function getSignups(filters: SignupFilters) {
  const page = filters.page ?? 1;
  const where = buildSignupWhere(filters);

  const [total, signups] = await Promise.all([
    prisma.waitlistSignup.count({ where }),
    prisma.waitlistSignup.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: {
        id: true,
        email: true,
        name: true,
        niche: true,
        earningsBand: true,
        source: true,
        profileCompletedAt: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    signups,
    total,
    page,
    totalPages: Math.ceil(total / PAGE_SIZE),
  };
}

export async function getSignupsForExport(filters: SignupFilters): Promise<WaitlistExportRow[]> {
  const where = buildSignupWhere(filters);

  return prisma.waitlistSignup.findMany({
    where,
    orderBy: { createdAt: "desc" },
    select: {
      email: true,
      name: true,
      niche: true,
      earningsBand: true,
      painPoint: true,
      referralSource: true,
      upworkUrl: true,
      source: true,
      utmSource: true,
      utmMedium: true,
      utmCampaign: true,
      profileCompletedAt: true,
      status: true,
      createdAt: true,
    },
  });
}
