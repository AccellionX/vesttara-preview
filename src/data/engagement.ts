import { createSeededRandom } from "@/lib/utils";
import type { EngagementEvent, EngagementType } from "@/types";
import { strategies } from "./strategies";

const AS_OF = new Date("2026-04-01T12:00:00.000Z");
const DAYS = 60;
const SEED = 20260401;

const TYPE_WEIGHTS: { type: EngagementType; weight: number }[] = [
  { type: "view", weight: 55 },
  { type: "watchlist", weight: 20 },
  { type: "document_open", weight: 15 },
  { type: "access_request", weight: 10 },
];

function pickType(rand: () => number): EngagementType {
  const total = TYPE_WEIGHTS.reduce((s, t) => s + t.weight, 0);
  let roll = rand() * total;
  for (const entry of TYPE_WEIGHTS) {
    roll -= entry.weight;
    if (roll <= 0) return entry.type;
  }
  return "view";
}

function isoDateDaysAgo(daysAgo: number): string {
  const d = new Date(AS_OF);
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

/** Deterministic 60-day engagement history (no Math.random at render). */
export function generateEngagementEvents(): EngagementEvent[] {
  const rand = createSeededRandom(SEED);
  const events: EngagementEvent[] = [];
  const strategyIds = strategies.map((s) => s.id);

  for (let day = DAYS - 1; day >= 0; day -= 1) {
    const date = isoDateDaysAgo(day);
    // 2–7 events per day, deterministic
    const count = 2 + Math.floor(rand() * 6);
    for (let i = 0; i < count; i += 1) {
      const strategyId =
        strategyIds[Math.floor(rand() * strategyIds.length)] ?? strategyIds[0];
      events.push({
        date,
        strategyId,
        type: pickType(rand),
      });
    }
  }

  return events;
}
