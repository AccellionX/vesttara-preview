import type { Allocator, GateResult, Strategy } from "@/types";

/** Escalate if allocator ticket range max is below strategy minimum. */
export function minimumGate(
  allocator: Allocator,
  strategy: Strategy
): GateResult {
  if (allocator.ticketRange.max < strategy.minimumInvestment) {
    return {
      gate: "minimum",
      result: "escalate",
      reason: `Allocator ticket max ($${allocator.ticketRange.max.toLocaleString()}) is below strategy minimum ($${strategy.minimumInvestment.toLocaleString()}).`,
    };
  }
  return {
    gate: "minimum",
    result: "pass",
    reason: "Allocator ticket range can meet the strategy minimum.",
  };
}
