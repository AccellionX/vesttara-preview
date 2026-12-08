import type { AccessRequest, AuditEvent, DemoState, InterestRecord } from "@/types";
import { DEMO_ALLOCATOR_ID } from "./allocators";
import { generateEngagementEvents } from "./engagement";

export const DEMO_STATE_VERSION = 2;

export const DEMO_SPONSOR_ID = "sp-northbridge";
export const DEMO_REVIEWER_NAME = "Vestted Compliance";

const initialAccessRequests: AccessRequest[] = [
  {
    id: "ar-pre-001",
    strategyId: "st-nb-senior-iv",
    allocatorId: "al-lakeside",
    consent: true,
    status: "pending",
    reason: "",
    createdAt: "2026-03-20T14:22:00.000Z",
    updatedAt: "2026-03-20T14:22:00.000Z",
  },
  {
    id: "ar-pre-002",
    strategyId: "st-sp-direct",
    allocatorId: "al-brightstone",
    consent: true,
    status: "pending",
    reason: "",
    createdAt: "2026-03-22T09:10:00.000Z",
    updatedAt: "2026-03-22T09:10:00.000Z",
  },
  {
    id: "ar-pre-003",
    strategyId: "st-cm-infra-ii",
    allocatorId: "al-bluehearth",
    consent: true,
    status: "pending",
    reason: "",
    createdAt: "2026-03-25T16:45:00.000Z",
    updatedAt: "2026-03-25T16:45:00.000Z",
  },
  {
    id: "ar-pre-004",
    strategyId: "st-hl-growth-iii",
    allocatorId: "al-willow",
    consent: true,
    status: "approved",
    reason: "Qualified purchaser status confirmed; ticket size aligned.",
    createdAt: "2026-03-10T11:00:00.000Z",
    updatedAt: "2026-03-12T15:30:00.000Z",
    escalatedAcknowledged: true,
  },
  {
    id: "ar-pre-005",
    strategyId: "st-ov-industrial",
    allocatorId: "al-ironwood",
    consent: true,
    status: "approved",
    reason: "Real estate interest and ticket range within policy.",
    createdAt: "2026-03-08T10:15:00.000Z",
    updatedAt: "2026-03-11T13:00:00.000Z",
  },
  {
    id: "ar-pre-006",
    strategyId: "st-nb-opp-spv",
    allocatorId: "al-summit",
    consent: true,
    status: "declined",
    reason: "Allocator investor status does not meet qualified purchaser requirement.",
    createdAt: "2026-03-05T08:40:00.000Z",
    updatedAt: "2026-03-06T12:05:00.000Z",
  },
  {
    id: "ar-pre-007",
    strategyId: "st-cm-energy-spv",
    allocatorId: "al-cedar",
    consent: true,
    status: "pending",
    reason: "",
    createdAt: "2026-03-27T17:20:00.000Z",
    updatedAt: "2026-03-27T17:20:00.000Z",
  },
];

const initialInterest: InterestRecord[] = [
  {
    strategyId: "st-nb-senior-iv",
    allocatorId: DEMO_ALLOCATOR_ID,
    status: "Evaluating",
    updatedAt: "2026-03-18T10:00:00.000Z",
  },
  {
    strategyId: "st-cm-infra-ii",
    allocatorId: DEMO_ALLOCATOR_ID,
    status: "Monitoring",
    updatedAt: "2026-03-19T11:00:00.000Z",
  },
  {
    strategyId: "st-sp-direct",
    allocatorId: "al-lakeside",
    status: "Indication of Interest",
    updatedAt: "2026-03-21T09:00:00.000Z",
  },
  {
    strategyId: "st-hl-growth-iii",
    allocatorId: "al-willow",
    status: "Indication of Interest",
    updatedAt: "2026-03-09T14:00:00.000Z",
  },
  {
    strategyId: "st-ov-industrial",
    allocatorId: "al-ironwood",
    status: "Indication of Interest",
    updatedAt: "2026-03-07T16:00:00.000Z",
  },
];

const initialAudit: AuditEvent[] = [
  {
    id: "au-001",
    at: "2026-03-05T08:40:00.000Z",
    actor: "Summit Ledger Wealth",
    action: "access_request_created",
    detail: "Requested access to Northbridge Opportunistic Credit SPV with consent.",
  },
  {
    id: "au-002",
    at: "2026-03-06T12:05:00.000Z",
    actor: DEMO_REVIEWER_NAME,
    action: "access_request_declined",
    detail:
      "Declined ar-pre-006: Allocator investor status does not meet qualified purchaser requirement.",
  },
  {
    id: "au-003",
    at: "2026-03-10T11:00:00.000Z",
    actor: "Willowbrook Family Office",
    action: "access_request_created",
    detail: "Requested access to Harborline Growth Equity Fund III with consent.",
  },
  {
    id: "au-004",
    at: "2026-03-12T15:30:00.000Z",
    actor: DEMO_REVIEWER_NAME,
    action: "access_request_approved",
    detail: "Approved ar-pre-004: Qualified purchaser status confirmed; ticket size aligned.",
  },
  {
    id: "au-005",
    at: "2026-03-18T10:00:00.000Z",
    actor: "Meridian Ridge Advisors",
    action: "interest_status_changed",
    detail: "Set interest on Northbridge Senior Credit Fund IV to Evaluating.",
  },
  {
    id: "au-006",
    at: "2026-03-20T14:22:00.000Z",
    actor: "Lakeside Advisory Group",
    action: "access_request_created",
    detail: "Requested access to Northbridge Senior Credit Fund IV with consent.",
  },
];

export function createInitialDemoState(): DemoState {
  return {
    version: DEMO_STATE_VERSION,
    role: "allocator",
    watchlist: ["st-nb-senior-iv", "st-cm-infra-ii"],
    interestStatuses: initialInterest,
    accessRequests: initialAccessRequests,
    auditEvents: initialAudit,
    engagementEvents: generateEngagementEvents(),
    askedQuestions: [],
  };
}
