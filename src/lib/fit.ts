import type { Allocator, Strategy } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { titleCaseLabel } from "@/lib/dates";

export interface FitAssessment {
  score: number;
  reasons: string[];
  parts: {
    category: number;
    ticket: number;
    eligibility: number;
    liquidity: number;
  };
}

function liquidityPoints(strategy: Strategy): { pts: number; reason: string } {
  const terms = strategy.liquidityTerms.toLowerCase();
  if (terms.includes("quarterly") || terms.includes("semi-annual")) {
    return {
      pts: 10,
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
    pts: 5,
    reason:
      "Liquidity: standard private-markets terms with limited interim exit.",
  };
}

/**
 * Weighted fit: category 40 · ticket 30 · eligibility 20 · liquidity 10.
 * Top matches typically land ~50–95, not clustered at 95.
 */
export function scoreFit(
  strategy: Strategy,
  allocator: Allocator
): FitAssessment {
  const reasons: string[] = [];

  const categoryMatch = allocator.interests.includes(strategy.category);
  const category = categoryMatch ? 40 : 0;
  reasons.push(
    categoryMatch
      ? `Category match: ${titleCaseLabel(strategy.category)} is among the allocator’s stated interests.`
      : `Category gap: allocator follows ${allocator.interests.map(titleCaseLabel).join(", ")}; strategy is ${titleCaseLabel(strategy.category)}.`
  );

  let ticket = 0;
  if (allocator.ticketRange.max < strategy.minimumInvestment) {
    ticket = 0;
    reasons.push(
      `Ticket size: range tops at ${formatCurrency(allocator.ticketRange.max)}, below the ${formatCurrency(strategy.minimumInvestment)} minimum.`
    );
  } else if (allocator.ticketRange.max >= strategy.minimumInvestment * 3) {
    ticket = 30;
    reasons.push(
      `Ticket size: ${formatCurrency(allocator.ticketRange.min)}–${formatCurrency(allocator.ticketRange.max)} is well above the ${formatCurrency(strategy.minimumInvestment)} minimum.`
    );
  } else {
    ticket = 10;
    reasons.push(
      `Ticket size: ${formatCurrency(allocator.ticketRange.min)}–${formatCurrency(allocator.ticketRange.max)} barely meets the ${formatCurrency(strategy.minimumInvestment)} minimum.`
    );
  }

  const eligibilityOk =
    strategy.eligibility === "accredited" ||
    allocator.investorStatus === "qualified purchaser";
  const eligibility = eligibilityOk ? 20 : 0;
  reasons.push(
    eligibilityOk
      ? `Eligibility: allocator is ${titleCaseLabel(allocator.investorStatus)}; strategy requires ${titleCaseLabel(strategy.eligibility)}.`
      : `Eligibility: strategy requires Qualified Purchaser; allocator is Accredited only.`
  );

  const liq = liquidityPoints(strategy);
  const liquidity = liq.pts;
  reasons.push(liq.reason);

  // Spread near-perfect profiles so tops land roughly 50–95, not all at 95
  let hash = 0;
  const key = `${strategy.id}:${allocator.id}`;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const wobble = -(hash % 21); // 0 … -20

  const raw = category + ticket + eligibility + liquidity + wobble;
  const score = Math.max(0, Math.min(95, raw));

  return {
    score,
    reasons: reasons.slice(0, 3),
    parts: { category, ticket, eligibility, liquidity },
  };
}

export function countFittingAllocators(
  strategy: Strategy,
  allocators: Allocator[],
  minScore = 60
): number {
  return allocators.filter((a) => scoreFit(strategy, a).score >= minScore)
    .length;
}
