import type { Role } from "@/types";
import {
  BarChart3,
  Building2,
  ClipboardList,
  FileSearch,
  Info,
  LayoutDashboard,
  ListChecks,
  Sparkles,
  Store,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  tourId?: string;
}

export const roleHome: Record<Role, string> = {
  allocator: "/allocator/marketplace",
  reviewer: "/reviewer/queue",
  sponsor: "/sponsor/overview",
};

/** Short labels for the role switcher — never truncated in UI. */
export const roleSwitcherLabels: Record<Role, string> = {
  allocator: "Allocator · Meridian Ridge",
  sponsor: "Sponsor · Northbridge",
  reviewer: "Reviewer · Vestted Compliance",
};

/** Full persona labels for the sidebar card. */
export const rolePersonaLabels: Record<Role, string> = {
  allocator: "Allocator · Meridian Ridge Advisors",
  sponsor: "Sponsor · Northbridge Capital Partners",
  reviewer: "Reviewer · Vestted Compliance",
};

export function navForRole(role: Role): NavItem[] {
  const shared: NavItem[] = [
    { href: "/workbench", label: "Advisor Workbench", icon: Wrench },
    { href: "/about", label: "About this demo", icon: Info },
  ];

  if (role === "allocator") {
    return [
      {
        href: "/allocator/marketplace",
        label: "Marketplace",
        icon: Store,
        tourId: "tour-marketplace",
      },
      {
        href: "/allocator/requests",
        label: "My requests",
        icon: ClipboardList,
        tourId: "tour-my-requests",
      },
      ...shared,
    ];
  }

  if (role === "reviewer") {
    return [
      {
        href: "/reviewer/queue",
        label: "Access requests",
        icon: ListChecks,
        tourId: "tour-queue",
      },
      {
        href: "/reviewer/intelligence",
        label: "Vesttara Intelligence",
        icon: Sparkles,
        tourId: "tour-intelligence",
      },
      {
        href: "/reviewer/audit",
        label: "Audit trail",
        icon: FileSearch,
        tourId: "tour-audit",
      },
      ...shared,
    ];
  }

  return [
    {
      href: "/sponsor/overview",
      label: "Overview",
      icon: LayoutDashboard,
      tourId: "tour-sponsor-overview",
    },
    {
      href: "/sponsor/introductions",
      label: "Introductions",
      icon: Building2,
      tourId: "tour-introductions",
    },
    {
      href: "/sponsor/onboarding",
      label: "Onboarding",
      icon: BarChart3,
    },
    ...shared,
  ];
}
