import type { AccessRequest, Allocator, GateResult, Strategy } from "@/types";
import { consentGate } from "./consentGate";
import { conflictGate } from "./conflictGate";
import { eligibilityGate } from "./eligibilityGate";
import { freshnessGate } from "./freshnessGate";
import { minimumGate } from "./minimumGate";

export { consentGate } from "./consentGate";
export { conflictGate } from "./conflictGate";
export { eligibilityGate } from "./eligibilityGate";
export { freshnessGate, GATE_AS_OF, FRESHNESS_DAYS } from "./freshnessGate";
export { minimumGate } from "./minimumGate";

export function hasConsentForPair(
  accessRequests: AccessRequest[],
  strategyId: string,
  allocatorId: string
): boolean {
  return accessRequests.some(
    (r) =>
      r.strategyId === strategyId &&
      r.allocatorId === allocatorId &&
      r.consent === true
  );
}

export function runPolicyGates(input: {
  strategy: Strategy;
  allocator: Allocator;
  hasConsent: boolean;
}): GateResult[] {
  const { strategy, allocator, hasConsent } = input;
  return [
    consentGate(hasConsent),
    eligibilityGate(allocator, strategy),
    minimumGate(allocator, strategy),
    conflictGate(strategy),
    freshnessGate(strategy),
  ];
}

export function summarizeGates(results: GateResult[]): {
  hasBlock: boolean;
  hasEscalate: boolean;
  worst: "pass" | "escalate" | "block";
} {
  const hasBlock = results.some((r) => r.result === "block");
  const hasEscalate = results.some((r) => r.result === "escalate");
  return {
    hasBlock,
    hasEscalate,
    worst: hasBlock ? "block" : hasEscalate ? "escalate" : "pass",
  };
}
