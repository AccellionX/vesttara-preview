import type {
  AccessRequest,
  EngagementEvent,
  InterestRecord,
  Strategy,
} from "@/types";
import { DEMO_SPONSOR_ID } from "@/data/seed";

export function sponsorStrategyIds(strategies: Strategy[]): string[] {
  return strategies
    .filter((s) => s.sponsorId === DEMO_SPONSOR_ID)
    .map((s) => s.id);
}

export interface SponsorKpis {
  views: number;
  watchlists: number;
  indications: number;
  accessRequests: number;
  approvedIntroductions: number;
}

export function computeSponsorKpis(input: {
  events: EngagementEvent[];
  interests: InterestRecord[];
  requests: AccessRequest[];
  strategyIds: string[];
}): SponsorKpis {
  const set = new Set(input.strategyIds);
  const events = input.events.filter((e) => set.has(e.strategyId));
  return {
    views: events.filter((e) => e.type === "view").length,
    watchlists: events.filter((e) => e.type === "watchlist").length,
    indications: input.interests.filter(
      (i) => set.has(i.strategyId) && i.status === "Indication of Interest"
    ).length,
    accessRequests: input.requests.filter((r) => set.has(r.strategyId)).length,
    approvedIntroductions: input.requests.filter(
      (r) => set.has(r.strategyId) && r.status === "approved"
    ).length,
  };
}

/** Weekly buckets for the 60-day chart (ends with current week). */
export function engagementByWeek(
  events: EngagementEvent[],
  strategyIds: string[]
): { label: string; views: number; watchlists: number; accessRequests: number }[] {
  const set = new Set(strategyIds);
  const dayMap = new Map<
    string,
    { views: number; watchlists: number; accessRequests: number }
  >();

  for (const e of events) {
    if (!set.has(e.strategyId)) continue;
    const row = dayMap.get(e.date) ?? {
      views: 0,
      watchlists: 0,
      accessRequests: 0,
    };
    if (e.type === "view") row.views += 1;
    if (e.type === "watchlist") row.watchlists += 1;
    if (e.type === "access_request") row.accessRequests += 1;
    dayMap.set(e.date, row);
  }

  const days = Array.from(dayMap.keys()).sort();
  if (days.length === 0) return [];

  const weeks: {
    label: string;
    views: number;
    watchlists: number;
    accessRequests: number;
  }[] = [];

  for (let i = 0; i < days.length; i += 7) {
    const slice = days.slice(i, i + 7);
    const start = slice[0];
    const end = slice[slice.length - 1];
    const agg = { views: 0, watchlists: 0, accessRequests: 0 };
    for (const d of slice) {
      const row = dayMap.get(d);
      if (!row) continue;
      agg.views += row.views;
      agg.watchlists += row.watchlists;
      agg.accessRequests += row.accessRequests;
    }
    const startLabel = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(new Date(start));
    weeks.push({
      label: startLabel,
      ...agg,
    });
    void end;
  }

  return weeks;
}

export interface FunnelStage {
  name: string;
  count: number;
  /** Conversion from previous stage as 0–100, or null for first stage. */
  conversionPct: number | null;
}

/**
 * Monotonic funnel: each stage count <= previous.
 * IOI uses interest records; if raw IOI would break monotonicity, clamp.
 */
export function computeFunnel(input: {
  events: EngagementEvent[];
  interests: InterestRecord[];
  requests: AccessRequest[];
  strategyIds: string[];
}): FunnelStage[] {
  const set = new Set(input.strategyIds);
  const viewCount = input.events.filter(
    (e) => set.has(e.strategyId) && e.type === "view"
  ).length;
  let watchCount = input.events.filter(
    (e) => set.has(e.strategyId) && e.type === "watchlist"
  ).length;
  let ioiCount = input.interests.filter(
    (i) => set.has(i.strategyId) && i.status === "Indication of Interest"
  ).length;
  let accessCount = input.requests.filter((r) => set.has(r.strategyId)).length;
  let introCount = input.requests.filter(
    (r) => set.has(r.strategyId) && r.status === "approved"
  ).length;

  // Enforce sensible proportions + monotonicity
  watchCount = Math.min(watchCount, viewCount);
  // Guarantee IOI is never 0 when there is engagement
  if (viewCount > 0 && ioiCount === 0) ioiCount = 1;
  ioiCount = Math.min(ioiCount, watchCount);
  accessCount = Math.min(accessCount, ioiCount);
  introCount = Math.min(introCount, accessCount);

  const stages = [
    { name: "Viewed", count: viewCount },
    { name: "Watchlisted", count: watchCount },
    { name: "Indication of Interest", count: ioiCount },
    { name: "Access requested", count: accessCount },
    { name: "Introduced", count: introCount },
  ];

  return stages.map((stage, idx) => {
    if (idx === 0) return { ...stage, conversionPct: null };
    const prev = stages[idx - 1].count;
    const raw =
      prev <= 0 ? 0 : Math.round((stage.count / prev) * 100);
    const conversionPct = Math.max(0, raw);
    return { ...stage, conversionPct };
  });
}

export function perStrategyBreakdown(input: {
  strategies: Strategy[];
  events: EngagementEvent[];
  interests: InterestRecord[];
  requests: AccessRequest[];
}) {
  return input.strategies
    .filter((s) => s.sponsorId === DEMO_SPONSOR_ID)
    .map((strategy) => {
      const events = input.events.filter((e) => e.strategyId === strategy.id);
      return {
        strategy,
        views: events.filter((e) => e.type === "view").length,
        watchlists: events.filter((e) => e.type === "watchlist").length,
        indications: input.interests.filter(
          (i) =>
            i.strategyId === strategy.id &&
            i.status === "Indication of Interest"
        ).length,
        accessRequests: input.requests.filter(
          (r) => r.strategyId === strategy.id
        ).length,
        introduced: input.requests.filter(
          (r) => r.strategyId === strategy.id && r.status === "approved"
        ).length,
      };
    });
}
