import type { GateResult, Strategy } from "@/types";

/** Escalate if the strategy is affiliated with Vestted. */
export function conflictGate(strategy: Strategy): GateResult {
  if (strategy.affiliatedWithVestted) {
    return {
      gate: "conflict",
      result: "escalate",
      reason:
        "Strategy is affiliated with Vestted. Disclose the relationship and obtain independent review before introduction.",
    };
  }
  return {
    gate: "conflict",
    result: "pass",
    reason: "No Vestted affiliation flagged for this strategy.",
  };
}
