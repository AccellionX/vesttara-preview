import type { GateResult } from "@/types";

/** Block until the allocator has consented to share firm details with the sponsor. */
export function consentGate(hasConsent: boolean): GateResult {
  if (!hasConsent) {
    return {
      gate: "consent",
      result: "block",
      reason: "Allocator has not consented to share firm details with this sponsor.",
    };
  }
  return {
    gate: "consent",
    result: "pass",
    reason: "Explicit consent recorded for this introduction.",
  };
}
