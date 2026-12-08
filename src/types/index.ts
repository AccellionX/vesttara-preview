export type Role = "sponsor" | "allocator" | "reviewer";

export type StrategyCategory =
  | "private credit"
  | "real estate"
  | "infrastructure"
  | "private equity"
  | "SPV";

export type InvestorStatus = "accredited" | "qualified purchaser";

export type AllocatorType = "RIA" | "family office";

export type InterestStatus =
  | "Indication of Interest"
  | "Evaluating"
  | "Monitoring"
  | "Pass";

export type AccessRequestStatus = "pending" | "approved" | "declined";

export type EngagementType =
  | "view"
  | "watchlist"
  | "document_open"
  | "access_request";

export type GateName =
  | "consent"
  | "eligibility"
  | "minimum"
  | "conflict"
  | "freshness";

export type GateOutcome = "pass" | "block" | "escalate";

export interface Sponsor {
  id: string;
  name: string;
  description: string;
  headquarters: string;
  foundedYear: number;
  aumLabel: string;
}

export interface StrategyDocument {
  id: string;
  name: string;
  lastUpdated: string;
  text: string;
}

export interface Strategy {
  id: string;
  sponsorId: string;
  name: string;
  category: StrategyCategory;
  jurisdiction: string;
  targetReturnRange: string;
  minimumInvestment: number;
  fees: string;
  liquidityTerms: string;
  eligibility: InvestorStatus;
  documents: StrategyDocument[];
  affiliatedWithVestted: boolean;
  summary: string;
}

export interface Allocator {
  id: string;
  name: string;
  type: AllocatorType;
  location: string;
  investorStatus: InvestorStatus;
  interests: StrategyCategory[];
  ticketRange: { min: number; max: number };
}

export interface AccessRequest {
  id: string;
  strategyId: string;
  allocatorId: string;
  consent: boolean;
  status: AccessRequestStatus;
  reason: string;
  createdAt: string;
  updatedAt: string;
  escalatedAcknowledged?: boolean;
  crmSentAt?: string;
}

export interface AuditEvent {
  id: string;
  at: string;
  actor: string;
  action: string;
  detail: string;
}

export interface EngagementEvent {
  date: string;
  strategyId: string;
  type: EngagementType;
}

export interface GateResult {
  gate: GateName;
  result: GateOutcome;
  reason: string;
}

export interface InterestRecord {
  strategyId: string;
  allocatorId: string;
  status: InterestStatus;
  updatedAt: string;
}

export interface DemoState {
  version: number;
  role: Role;
  watchlist: string[];
  interestStatuses: InterestRecord[];
  accessRequests: AccessRequest[];
  auditEvents: AuditEvent[];
  engagementEvents: EngagementEvent[];
  askedQuestions: {
    id: string;
    strategyId: string;
    question: string;
    answer: string;
    at: string;
  }[];
}
