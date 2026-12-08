import { describe, expect, it } from "vitest";
import { createInitialDemoState, DEMO_SPONSOR_ID } from "@/data/seed";
import { strategies } from "@/data";
import { daysAgoDateOnly } from "@/lib/dates";
import { engagementByWeek, engagementChartTicks } from "./sponsorMetrics";

describe("engagementByWeek chart series", () => {
  it("has length 60, ends today, and never null", () => {
    const state = createInitialDemoState();
    const strategyIds = strategies
      .filter((s) => s.sponsorId === DEMO_SPONSOR_ID)
      .map((s) => s.id);
    const series = engagementByWeek(state.engagementEvents, strategyIds);
    const today = daysAgoDateOnly(0);

    expect(series).toHaveLength(60);
    expect(series[series.length - 1]?.date).toBe(today);

    for (const point of series) {
      expect(point.date).toEqual(expect.any(String));
      expect(point.label).toEqual(expect.any(String));
      expect(point.views).not.toBeNull();
      expect(point.watchlists).not.toBeNull();
      expect(point.accessRequests).not.toBeNull();
      expect(Number.isFinite(point.views)).toBe(true);
      expect(Number.isFinite(point.watchlists)).toBe(true);
      expect(Number.isFinite(point.accessRequests)).toBe(true);
    }

    expect(series[0]?.date).toBe(daysAgoDateOnly(59));
    const ticks = engagementChartTicks(series);
    expect(ticks[ticks.length - 1]).toBe(today);
    expect(ticks.length).toBeGreaterThan(4);
  });
});
