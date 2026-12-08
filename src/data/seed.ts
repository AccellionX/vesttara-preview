import type { AccessRequest, AuditEvent, DemoState, InterestRecord } from "@/types";
import { DEMO_ALLOCATOR_ID } from "./allocators";
import { generateEngagementEvents } from "./engagement";
import { relativeSeedTimestamps } from "./relativeDates";

export const DEMO_STATE_VERSION = 4;

export const DEMO_SPONSOR_ID = "sp-northbridge";
export const DEMO_REVIEWER_NAME = "Vestted Compliance";

function buildSeedRequests(): AccessRequest[] {
  const t = relativeSeedTimestamps().req;
  return [
    {
      id: "ar-pre-001",
      strategyId: "st-nb-senior-iv",
      allocatorId: "al-lakeside",
      consent: true,
      status: "pending",
      reason: "",
      createdAt: t.lakeside.created,
      updatedAt: t.lakeside.updated,
    },
    {
      id: "ar-pre-002",
      strategyId: "st-sp-direct",
      allocatorId: "al-brightstone",
      consent: true,
      status: "pending",
      reason: "",
      createdAt: t.brightstone.created,
      updatedAt: t.brightstone.updated,
    },
    {
      id: "ar-pre-003",
      strategyId: "st-cm-infra-ii",
      allocatorId: "al-bluehearth",
      consent: true,
      status: "pending",
      reason: "",
      createdAt: t.bluehearth.created,
      updatedAt: t.bluehearth.updated,
    },
    {
      id: "ar-pre-004",
      strategyId: "st-hl-growth-iii",
      allocatorId: "al-willow",
      consent: true,
      status: "approved",
      reason: "Qualified purchaser status confirmed; ticket size aligned.",
      createdAt: t.willow.created,
      updatedAt: t.willow.updated,
      escalatedAcknowledged: true,
    },
    {
      id: "ar-pre-005",
      strategyId: "st-ov-industrial",
      allocatorId: "al-ironwood",
      consent: true,
      status: "approved",
      reason: "Real estate interest and ticket range within policy.",
      createdAt: t.ironwood.created,
      updatedAt: t.ironwood.updated,
    },
    {
      id: "ar-pre-006",
      strategyId: "st-nb-opp-spv",
      allocatorId: "al-summit",
      consent: true,
      status: "declined",
      reason:
        "Allocator investor status does not meet qualified purchaser requirement.",
      createdAt: t.summit.created,
      updatedAt: t.summit.updated,
    },
    {
      id: "ar-pre-007",
      strategyId: "st-cm-energy-spv",
      allocatorId: "al-cedar",
      consent: true,
      status: "pending",
      reason: "",
      createdAt: t.cedar.created,
      updatedAt: t.cedar.updated,
    },
  ];
}

function buildSeedInterest(): InterestRecord[] {
  const t = relativeSeedTimestamps().interest;
  return [
    {
      strategyId: "st-nb-senior-iv",
      allocatorId: DEMO_ALLOCATOR_ID,
      status: "Evaluating",
      updatedAt: t.meridianSenior,
    },
    {
      strategyId: "st-nb-senior-iv",
      allocatorId: "al-lakeside",
      status: "Indication of Interest",
      updatedAt: t.lakesideSilver,
    },
    {
      strategyId: "st-nb-senior-iv",
      allocatorId: "al-brightstone",
      status: "Indication of Interest",
      updatedAt: t.brightstoneSenior,
    },
    {
      strategyId: "st-nb-senior-iv",
      allocatorId: "al-bluehearth",
      status: "Indication of Interest",
      updatedAt: t.bluehearthSenior,
    },
    {
      strategyId: "st-nb-senior-iv",
      allocatorId: "al-ridgepath",
      status: "Indication of Interest",
      updatedAt: t.ridgepathSenior,
    },
    {
      strategyId: "st-nb-opp-spv",
      allocatorId: "al-willow",
      status: "Indication of Interest",
      updatedAt: t.willowGrowth,
    },
    {
      strategyId: "st-nb-opp-spv",
      allocatorId: "al-cedar",
      status: "Indication of Interest",
      updatedAt: t.northfenInfra,
    },
    {
      strategyId: "st-nb-opp-spv",
      allocatorId: "al-amberly",
      status: "Indication of Interest",
      updatedAt: t.willowGrowth,
    },
    {
      strategyId: "st-nb-senior-iv",
      allocatorId: "al-stoneharbor",
      status: "Indication of Interest",
      updatedAt: t.brightstoneSenior,
    },
    {
      strategyId: "st-nb-senior-iv",
      allocatorId: "al-summit",
      status: "Indication of Interest",
      updatedAt: t.ridgepathSenior,
    },
    {
      strategyId: "st-cm-infra-ii",
      allocatorId: DEMO_ALLOCATOR_ID,
      status: "Monitoring",
      updatedAt: t.meridianInfra,
    },
    {
      strategyId: "st-cm-infra-ii",
      allocatorId: "al-northfen",
      status: "Indication of Interest",
      updatedAt: t.northfenInfra,
    },
    {
      strategyId: "st-sp-direct",
      allocatorId: "al-lakeside",
      status: "Indication of Interest",
      updatedAt: t.lakesideSilver,
    },
    {
      strategyId: "st-hl-growth-iii",
      allocatorId: "al-willow",
      status: "Indication of Interest",
      updatedAt: t.willowGrowth,
    },
    {
      strategyId: "st-ov-industrial",
      allocatorId: "al-ironwood",
      status: "Indication of Interest",
      updatedAt: t.ironwoodOak,
    },
  ];
}

function buildSeedAudit(): AuditEvent[] {
  const t = relativeSeedTimestamps().audit;
  return [
    {
      id: "au-001",
      at: t.a1,
      actor: "Summit Ledger Wealth",
      action: "access_request_created",
      detail:
        "Requested access to Northbridge Opportunistic Credit SPV with consent.",
    },
    {
      id: "au-002",
      at: t.a2,
      actor: DEMO_REVIEWER_NAME,
      action: "access_request_declined",
      detail:
        "Declined access: allocator investor status does not meet qualified purchaser requirement.",
    },
    {
      id: "au-003",
      at: t.a3,
      actor: "Willowbrook Family Office",
      action: "access_request_created",
      detail:
        "Requested access to Harborline Growth Equity Fund III with consent.",
    },
    {
      id: "au-004",
      at: t.a4,
      actor: DEMO_REVIEWER_NAME,
      action: "access_request_approved",
      detail:
        "Approved access: qualified purchaser status confirmed; ticket size aligned.",
    },
    {
      id: "au-005",
      at: t.a5,
      actor: "Meridian Ridge Advisors",
      action: "interest_status_changed",
      detail: "Set interest on Northbridge Senior Credit Fund IV to Evaluating.",
    },
    {
      id: "au-006",
      at: t.a6,
      actor: "Lakeside Advisory Group",
      action: "access_request_created",
      detail:
        "Requested access to Northbridge Senior Credit Fund IV with consent.",
    },
  ];
}

export function createInitialDemoState(): DemoState {
  return {
    version: DEMO_STATE_VERSION,
    role: "allocator",
    watchlist: ["st-nb-senior-iv", "st-cm-infra-ii"],
    interestStatuses: buildSeedInterest(),
    accessRequests: buildSeedRequests(),
    auditEvents: buildSeedAudit(),
    engagementEvents: generateEngagementEvents(),
    askedQuestions: [],
  };
}
