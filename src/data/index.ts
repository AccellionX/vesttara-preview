import type { Allocator, Sponsor, Strategy } from "@/types";
import { allocators, DEMO_ALLOCATOR_ID } from "./allocators";
import { sponsors } from "./sponsors";
import { strategies as rawStrategies } from "./strategies";
import { withRelativeDocumentDates } from "./relativeDates";
import {
  createInitialDemoState,
  DEMO_REVIEWER_NAME,
  DEMO_SPONSOR_ID,
} from "./seed";

export const strategies: Strategy[] = withRelativeDocumentDates(rawStrategies);

export {
  allocators,
  DEMO_ALLOCATOR_ID,
  DEMO_REVIEWER_NAME,
  DEMO_SPONSOR_ID,
  sponsors,
  createInitialDemoState,
};

export function getSponsor(id: string): Sponsor | undefined {
  return sponsors.find((s) => s.id === id);
}

export function getStrategy(id: string): Strategy | undefined {
  return strategies.find((s) => s.id === id);
}

export function getAllocator(id: string): Allocator | undefined {
  return allocators.find((a) => a.id === id);
}

export function getStrategiesBySponsor(sponsorId: string): Strategy[] {
  return strategies.filter((s) => s.sponsorId === sponsorId);
}

export function getDemoAllocator(): Allocator {
  const allocator = getAllocator(DEMO_ALLOCATOR_ID);
  if (!allocator) throw new Error("Demo allocator missing");
  return allocator;
}

export function getDemoSponsor(): Sponsor {
  const sponsor = getSponsor(DEMO_SPONSOR_ID);
  if (!sponsor) throw new Error("Demo sponsor missing");
  return sponsor;
}
