import type { Allocator, GateResult, Strategy } from "@/types";

/** Block if allocator investor status does not meet strategy eligibility. */
export function eligibilityGate(
  allocator: Allocator,
  strategy: Strategy
): GateResult {
  if (
    strategy.eligibility === "qualified purchaser" &&
    allocator.investorStatus !== "qualified purchaser"
  ) {
    return {
      gate: "eligibility",
      result: "block",
      reason: `Strategy requires qualified purchaser; allocator is ${allocator.investorStatus}.`,
    };
  }
  return {
    gate: "eligibility",
    result: "pass",
    reason: `Allocator status (${allocator.investorStatus}) meets strategy eligibility (${strategy.eligibility}).`,
  };
}
