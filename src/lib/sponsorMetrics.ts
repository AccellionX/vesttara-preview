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

export function filterSponsorEngagement(
  events: EngagementEvent[],
  strategyIds: string[]
): EngagementEvent[] {
  const set = new Set(strategyIds);
  return events.filter((e) => set.has(e.strategyId));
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
      (i) =>
        set.has(i.strategyId) && i.status === "Indication of Interest"
    ).length,
    accessRequests: input.requests.filter((r) => set.has(r.strategyId)).length,
    approvedIntroductions: input.requests.filter(
      (r) => set.has(r.strategyId) && r.status === "approved"
    ).length,
  };
}

export function engagementByDay(
  events: EngagementEvent[],
  strategyIds: string[]
): { date: string; views: number; watchlists: number; accessRequests: number }[] {
  const set = new Set(strategyIds);
  const map = new Map<
    string,
    { date: string; views: number; watchlists: number; accessRequests: number }
  >();
  for (const e of events) {
    if (!set.has(e.strategyId)) continue;
    const row = map.get(e.date) ?? {
      date: e.date,
      views: 0,
      watchlists: 0,
      accessRequests: 0,
    };
    if (e.type === "view") row.views += 1;
    if (e.type === "watchlist") row.watchlists += 1;
    if (e.type === "access_request") row.accessRequests += 1;
    map.set(e.date, row);
  }
  return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
}

export interface FunnelStage {
  name: string;
  count: number;
  dropOffPct: number | null;
}

export function computeFunnel(input: {
  events: EngagementEvent[];
  interests: InterestRecord[];
  requests: AccessRequest[];
  strategyIds: string[];
}): FunnelStage[] {
  const set = new Set(input.strategyIds);
  const viewed = new Set(
    input.events
      .filter((e) => set.has(e.strategyId) && e.type === "view")
      .map((e) => e.strategyId)
  ).size;
  // Use event counts for volume funnel (demo clarity)
  const viewCount = input.events.filter(
    (e) => set.has(e.strategyId) && e.type === "view"
  ).length;
  const watchCount = input.events.filter(
    (e) => set.has(e.strategyId) && e.type === "watchlist"
  ).length;
  const ioiCount = input.interests.filter(
    (i) => set.has(i.strategyId) && i.status === "Indication of Interest"
  ).length;
  const accessCount = input.requests.filter((r) => set.has(r.strategyId)).length;
  const introCount = input.requests.filter(
    (r) => set.has(r.strategyId) && r.status === "approved"
  ).length;

  const stages = [
    { name: "Viewed", count: viewCount },
    { name: "Watchlisted", count: watchCount },
    { name: "Indication of Interest", count: ioiCount },
    { name: "Access requested", count: accessCount },
    { name: "Introduced", count: introCount },
  ];

  void viewed;

  return stages.map((stage, idx) => {
    if (idx === 0) return { ...stage, dropOffPct: null };
    const prev = stages[idx - 1].count;
    const dropOffPct =
      prev === 0 ? 0 : Math.round(((prev - stage.count) / prev) * 100);
    return { ...stage, dropOffPct };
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
