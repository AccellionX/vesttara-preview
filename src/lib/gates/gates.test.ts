import { describe, expect, it } from "vitest";
import type { Allocator, Strategy } from "@/types";
import { consentGate } from "./consentGate";
import { conflictGate } from "./conflictGate";
import { eligibilityGate } from "./eligibilityGate";
import { freshnessGate } from "./freshnessGate";
import { minimumGate } from "./minimumGate";

const baseAllocator: Allocator = {
  id: "al-test",
  name: "Test Allocator",
  type: "RIA",
  location: "Test City",
  investorStatus: "accredited",
  interests: ["private credit"],
  ticketRange: { min: 250000, max: 1000000 },
};

const baseStrategy: Strategy = {
  id: "st-test",
  sponsorId: "sp-test",
  name: "Test Strategy",
  category: "private credit",
  jurisdiction: "United States",
  targetReturnRange: "8–10%",
  minimumInvestment: 250000,
  fees: "1%",
  liquidityTerms: "Quarterly",
  eligibility: "accredited",
  affiliatedWithVestted: false,
  summary: "Test",
  documents: [
    {
      id: "d1",
      name: "Overview",
      lastUpdated: "2026-01-15",
      text: "Fresh document text.",
    },
  ],
};

describe("consentGate", () => {
  it("passes when consent is present", () => {
    expect(consentGate(true).result).toBe("pass");
  });
  it("blocks when consent is missing", () => {
    expect(consentGate(false).result).toBe("block");
  });
});

describe("eligibilityGate", () => {
  it("passes when status meets requirement", () => {
    expect(eligibilityGate(baseAllocator, baseStrategy).result).toBe("pass");
  });
  it("blocks accredited allocator on qualified purchaser strategy", () => {
    const strategy = {
      ...baseStrategy,
      eligibility: "qualified purchaser" as const,
    };
    expect(eligibilityGate(baseAllocator, strategy).result).toBe("block");
  });
  it("passes qualified purchaser on QP strategy", () => {
    const allocator = {
      ...baseAllocator,
      investorStatus: "qualified purchaser" as const,
    };
    const strategy = {
      ...baseStrategy,
      eligibility: "qualified purchaser" as const,
    };
    expect(eligibilityGate(allocator, strategy).result).toBe("pass");
  });
});

describe("minimumGate", () => {
  it("passes when ticket max meets minimum", () => {
    expect(minimumGate(baseAllocator, baseStrategy).result).toBe("pass");
  });
  it("escalates when ticket max is below minimum", () => {
    const allocator = {
      ...baseAllocator,
      ticketRange: { min: 50000, max: 100000 },
    };
    const strategy = { ...baseStrategy, minimumInvestment: 500000 };
    expect(minimumGate(allocator, strategy).result).toBe("escalate");
  });
});

describe("conflictGate", () => {
  it("passes when not affiliated", () => {
    expect(conflictGate(baseStrategy).result).toBe("pass");
  });
  it("escalates when affiliated with Vestted", () => {
    expect(
      conflictGate({ ...baseStrategy, affiliatedWithVestted: true }).result
    ).toBe("escalate");
  });
});

describe("freshnessGate", () => {
  it("passes when documents are fresh", () => {
    expect(freshnessGate(baseStrategy, "2026-04-01").result).toBe("pass");
  });
  it("escalates when documents are older than 180 days", () => {
    const strategy = {
      ...baseStrategy,
      documents: [
        {
          id: "d-old",
          name: "Old Overview",
          lastUpdated: "2025-06-12",
          text: "Stale",
        },
      ],
    };
    expect(freshnessGate(strategy, "2026-04-01").result).toBe("escalate");
  });
});
