import type { Allocator, Strategy } from "@/types";
import { formatCurrency } from "@/lib/utils";

export interface FitAssessment {
  score: number;
  reasons: string[];
}

/** Deterministic rules-based fit score (0–100) with plain-language reasons. */
export function scoreFit(strategy: Strategy, allocator: Allocator): FitAssessment {
  let score = 40;
  const reasons: string[] = [];

  const categoryMatch = allocator.interests.includes(strategy.category);
  if (categoryMatch) {
    score += 30;
    reasons.push(
      `Category match: allocator follows ${strategy.category}, which is this strategy’s category.`
    );
  } else {
    score -= 10;
    reasons.push(
      `Category gap: allocator interests are ${allocator.interests.join(", ")}; strategy is ${strategy.category}.`
    );
  }

  if (allocator.ticketRange.max >= strategy.minimumInvestment) {
    score += 20;
    reasons.push(
      `Ticket size: range ${formatCurrency(allocator.ticketRange.min)}–${formatCurrency(allocator.ticketRange.max)} can meet the ${formatCurrency(strategy.minimumInvestment)} minimum.`
    );
  } else {
    score -= 15;
    reasons.push(
      `Ticket size: range tops at ${formatCurrency(allocator.ticketRange.max)}, below the ${formatCurrency(strategy.minimumInvestment)} minimum.`
    );
  }

  const eligibilityOk =
    strategy.eligibility === "accredited" ||
    allocator.investorStatus === "qualified purchaser";
  if (eligibilityOk) {
    score += 15;
    reasons.push(
      `Eligibility: allocator is ${allocator.investorStatus}; strategy requires ${strategy.eligibility}.`
    );
  } else {
    score -= 25;
    reasons.push(
      `Eligibility: strategy requires qualified purchaser; allocator is accredited only.`
    );
  }

  const clamped = Math.max(0, Math.min(100, score));
  return { score: clamped, reasons: reasons.slice(0, 3) };
}

export function countFittingAllocators(
  strategy: Strategy,
  allocators: Allocator[],
  minScore = 60
): number {
  return allocators.filter((a) => scoreFit(strategy, a).score >= minScore).length;
}
