import type { Allocator, Strategy } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { titleCaseLabel } from "@/lib/dates";

export interface FitAssessment {
  score: number;
  reasons: string[];
}

function liquidityScore(strategy: Strategy): { pts: number; reason: string } {
  const terms = strategy.liquidityTerms.toLowerCase();
  if (terms.includes("quarterly") || terms.includes("semi-annual")) {
    return {
      pts: 12,
      reason:
        "Liquidity: periodic redemption windows align with advisory cash planning.",
    };
  }
  if (
    terms.includes("closed-end") ||
    terms.includes("hold-to-maturity") ||
    terms.includes("no interim") ||
    terms.includes("no redemption")
  ) {
    return {
      pts: 0,
      reason:
        "Liquidity: closed or hold-to-maturity terms reduce near-term flexibility.",
    };
  }
  return {
    pts: 6,
    reason:
      "Liquidity: standard private-markets terms with limited interim exit.",
  };
}

/** Deterministic rules-based fit score (~45–95) with plain-language reasons. */
export function scoreFit(
  strategy: Strategy,
  allocator: Allocator
): FitAssessment {
  let score = 52;
  const reasons: string[] = [];

  const categoryMatch = allocator.interests.includes(strategy.category);
  if (categoryMatch) {
    score += 18;
    reasons.push(
      `Category match: ${titleCaseLabel(strategy.category)} is among the allocator’s stated interests.`
    );
  } else {
    score -= 18;
    reasons.push(
      `Category gap: allocator follows ${allocator.interests.map(titleCaseLabel).join(", ")}; strategy is ${titleCaseLabel(strategy.category)}.`
    );
  }

  if (allocator.ticketRange.max >= strategy.minimumInvestment) {
    const headroom = allocator.ticketRange.max - strategy.minimumInvestment;
    score += headroom >= strategy.minimumInvestment ? 15 : 8;
    reasons.push(
      `Ticket size: ${formatCurrency(allocator.ticketRange.min)}–${formatCurrency(allocator.ticketRange.max)} can meet the ${formatCurrency(strategy.minimumInvestment)} minimum.`
    );
  } else {
    score -= 20;
    reasons.push(
      `Ticket size: range tops at ${formatCurrency(allocator.ticketRange.max)}, below the ${formatCurrency(strategy.minimumInvestment)} minimum.`
    );
  }

  const eligibilityOk =
    strategy.eligibility === "accredited" ||
    allocator.investorStatus === "qualified purchaser";
  if (eligibilityOk) {
    score += 12;
    reasons.push(
      `Eligibility: allocator is ${titleCaseLabel(allocator.investorStatus)}; strategy requires ${titleCaseLabel(strategy.eligibility)}.`
    );
  } else {
    score -= 25;
    reasons.push(
      `Eligibility: strategy requires Qualified Purchaser; allocator is Accredited only.`
    );
  }

  const liq = liquidityScore(strategy);
  score += liq.pts;
  reasons.push(liq.reason);

  const spread =
    (strategy.id.charCodeAt(strategy.id.length - 1) +
      allocator.id.charCodeAt(allocator.id.length - 1)) %
    9;
  score += spread - 4;

  const clamped = Math.max(45, Math.min(95, score));
  return { score: clamped, reasons: reasons.slice(0, 3) };
}

export function countFittingAllocators(
  strategy: Strategy,
  allocators: Allocator[],
  minScore = 60
): number {
  return allocators.filter((a) => scoreFit(strategy, a).score >= minScore)
    .length;
}
