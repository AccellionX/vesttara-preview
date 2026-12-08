import { daysAgoDateOnly, daysAgoIso } from "@/lib/dates";
import type { Strategy } from "@/types";

/** Only Opportunistic Credit SPV documents are stale (>180 days). */
const STALE_STRATEGY_ID = "st-nb-opp-spv";

const FRESH_OFFSETS: Record<string, number> = {
  "Strategy Overview": 18,
  "Terms Summary": 18,
  "Risk Factors": 32,
  "Track Record Note": 40,
};

export function withRelativeDocumentDates(strategies: Strategy[]): Strategy[] {
  return strategies.map((strategy) => {
    const stale = strategy.id === STALE_STRATEGY_ID;
    return {
      ...strategy,
      documents: strategy.documents.map((doc, index) => ({
        ...doc,
        lastUpdated: stale
          ? daysAgoDateOnly(200 + index * 7)
          : daysAgoDateOnly(FRESH_OFFSETS[doc.name] ?? 25 + index * 5),
      })),
    };
  });
}

export function relativeSeedTimestamps() {
  return {
    req: {
      lakeside: { created: daysAgoIso(8, 14, 22), updated: daysAgoIso(8, 14, 22) },
      brightstone: { created: daysAgoIso(6, 9, 10), updated: daysAgoIso(6, 9, 10) },
      bluehearth: { created: daysAgoIso(3, 16, 45), updated: daysAgoIso(3, 16, 45) },
      willow: { created: daysAgoIso(12, 11, 0), updated: daysAgoIso(10, 15, 30) },
      ironwood: { created: daysAgoIso(14, 10, 15), updated: daysAgoIso(11, 13, 0) },
      summit: { created: daysAgoIso(13, 8, 40), updated: daysAgoIso(12, 12, 5) },
      cedar: { created: daysAgoIso(2, 17, 20), updated: daysAgoIso(2, 17, 20) },
    },
    interest: {
      meridianSenior: daysAgoIso(9, 10, 0),
      meridianInfra: daysAgoIso(7, 11, 0),
      lakesideSilver: daysAgoIso(5, 9, 0),
      willowGrowth: daysAgoIso(11, 14, 0),
      ironwoodOak: daysAgoIso(10, 16, 0),
      brightstoneSenior: daysAgoIso(4, 13, 0),
      bluehearthSenior: daysAgoIso(6, 15, 0),
      ridgepathSenior: daysAgoIso(3, 10, 30),
      northfenInfra: daysAgoIso(8, 12, 0),
    },
    audit: {
      a1: daysAgoIso(13, 8, 40),
      a2: daysAgoIso(12, 12, 5),
      a3: daysAgoIso(12, 11, 0),
      a4: daysAgoIso(10, 15, 30),
      a5: daysAgoIso(9, 10, 0),
      a6: daysAgoIso(8, 14, 22),
    },
  };
}
