import { createSeededRandom } from "@/lib/utils";
import { daysAgoDateOnly } from "@/lib/dates";
import type { EngagementEvent } from "@/types";
import { strategies } from "./strategies";

const DAYS = 60;
const SEED = 20260408;
const NORTHBRIDGE_ID = "sp-northbridge";

/**
 * Deterministic 60-day engagement ending today.
 * Northbridge strategies receive ~1,200–1,800 views over the window.
 */
export function generateEngagementEvents(): EngagementEvent[] {
  const rand = createSeededRandom(SEED);
  const events: EngagementEvent[] = [];
  const northbridge = strategies
    .filter((s) => s.sponsorId === NORTHBRIDGE_ID)
    .map((s) => s.id);
  const others = strategies
    .filter((s) => s.sponsorId !== NORTHBRIDGE_ID)
    .map((s) => s.id);

  // Target ~1,450 Northbridge views across 60 days (~24/day average)
  const targetNbViews = 1450;
  let nbViewsPlaced = 0;

  for (let day = DAYS - 1; day >= 0; day -= 1) {
    const date = daysAgoDateOnly(day);
    // Slight weekday seasonality
    const weekdayBoost = day % 7 === 0 || day % 7 === 6 ? 0.75 : 1;
    const nbViewsToday = Math.max(
      8,
      Math.round((targetNbViews / DAYS) * weekdayBoost * (0.85 + rand() * 0.35))
    );
    for (let i = 0; i < nbViewsToday; i += 1) {
      const strategyId =
        northbridge[Math.floor(rand() * northbridge.length)] ?? northbridge[0];
      events.push({ date, strategyId, type: "view" });
      nbViewsPlaced += 1;
    }

    // Watchlists ~12% of views that day (for Northbridge)
    const nbWatch = Math.max(1, Math.round(nbViewsToday * 0.12));
    for (let i = 0; i < nbWatch; i += 1) {
      const strategyId =
        northbridge[Math.floor(rand() * northbridge.length)] ?? northbridge[0];
      events.push({ date, strategyId, type: "watchlist" });
    }

    // Occasional access_request / document_open signals
    if (rand() > 0.55) {
      events.push({
        date,
        strategyId: northbridge[Math.floor(rand() * northbridge.length)],
        type: "access_request",
      });
    }
    if (rand() > 0.4) {
      events.push({
        date,
        strategyId: northbridge[Math.floor(rand() * northbridge.length)],
        type: "document_open",
      });
    }

    // Other sponsors: lighter traffic
    const otherViews = 2 + Math.floor(rand() * 5);
    for (let i = 0; i < otherViews; i += 1) {
      events.push({
        date,
        strategyId: others[Math.floor(rand() * others.length)] ?? others[0],
        type: "view",
      });
    }
    if (rand() > 0.5) {
      events.push({
        date,
        strategyId: others[Math.floor(rand() * others.length)] ?? others[0],
        type: "watchlist",
      });
    }
  }

  void nbViewsPlaced;
  return events;
}
