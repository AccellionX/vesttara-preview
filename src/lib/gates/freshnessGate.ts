import { daysAgoDateOnly } from "@/lib/dates";
import { daysBetween } from "@/lib/utils";
import type { GateResult, Strategy } from "@/types";

export const FRESHNESS_DAYS = 180;

/** Escalate if any strategy document is older than 180 days (relative to today). */
export function freshnessGate(
  strategy: Strategy,
  asOf: string = daysAgoDateOnly(0)
): GateResult {
  const stale = strategy.documents.filter(
    (doc) => daysBetween(doc.lastUpdated, asOf) > FRESHNESS_DAYS
  );
  if (stale.length > 0) {
    const oldest = stale.reduce((a, b) =>
      a.lastUpdated < b.lastUpdated ? a : b
    );
    return {
      gate: "freshness",
      result: "escalate",
      reason: `Document “${oldest.name}” last updated ${oldest.lastUpdated} (more than ${FRESHNESS_DAYS} days before ${asOf}).`,
    };
  }
  return {
    gate: "freshness",
    result: "pass",
    reason: `All documents updated within ${FRESHNESS_DAYS} days of ${asOf}.`,
  };
}
