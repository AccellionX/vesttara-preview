import type { AccessRequest, Allocator, Strategy } from "@/types";

/** Simulated EspoCRM REST payload for an approved introduction. */
export function buildEspoCrmPayload(input: {
  request: AccessRequest;
  allocator: Allocator;
  strategy: Strategy;
  sponsorName: string;
}) {
  const { request, allocator, strategy, sponsorName } = input;
  return {
    contact: {
      name: allocator.name,
      type: allocator.type,
      location: allocator.location,
      investorStatus: allocator.investorStatus,
      ticketRange: allocator.ticketRange,
      interests: allocator.interests,
    },
    opportunity: {
      name: `${allocator.name} × ${strategy.name}`,
      stage: "Introduction Approved",
      amount: allocator.ticketRange.min,
      strategyId: strategy.id,
      strategyName: strategy.name,
      sponsorName,
      category: strategy.category,
      jurisdiction: strategy.jurisdiction,
      accessRequestId: request.id,
      approvedAt: request.updatedAt,
      reason: request.reason,
    },
    meta: {
      simulated: true,
      target: "EspoCRM REST API",
      note: "Preview only — no network call is made.",
    },
  };
}
