"use client";

import { CheckCircle2, Circle, Clock3 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SimulatedBadge } from "@/components/SimulatedBadge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDemoSponsor } from "@/data";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "Application", status: "complete" as const },
  { id: 2, label: "Readiness review", status: "complete" as const },
  { id: 3, label: "Vesttara buildout", status: "current" as const },
  { id: 4, label: "Listing live", status: "upcoming" as const },
];

const CHECKLIST = [
  { id: "fund-docs", label: "Fund documents", status: "complete" as const },
  { id: "track-record", label: "Track record", status: "complete" as const },
  {
    id: "compliance",
    label: "Compliance review",
    status: "in_progress" as const,
  },
  {
    id: "data-room",
    label: "Data room set up",
    status: "pending" as const,
  },
];

export default function OnboardingPage() {
  const sponsor = getDemoSponsor();

  return (
    <div>
      <PageHeader
        title="Onboarding"
        description={`Read-only stepper from application through listing live for ${sponsor.name}, with readiness checklist statuses.`}
      />

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">Onboarding progress</CardTitle>
            <SimulatedBadge />
          </div>
        </CardHeader>
        <CardContent>
          <ol className="grid gap-3 sm:grid-cols-4">
            {STEPS.map((step, index) => (
              <li
                key={step.id}
                className={cn(
                  "rounded-md border px-3 py-3",
                  step.status === "current"
                    ? "border-teal bg-teal/5"
                    : "border-slate-200 bg-white"
                )}
              >
                <p className="text-xs text-slate-500">Step {index + 1}</p>
                <p className="mt-1 font-medium text-navy">{step.label}</p>
                <Badge
                  className="mt-2"
                  variant={
                    step.status === "complete"
                      ? "pass"
                      : step.status === "current"
                        ? "teal"
                        : "secondary"
                  }
                >
                  {step.status === "complete"
                    ? "Complete"
                    : step.status === "current"
                      ? "In progress"
                      : "Not started"}
                </Badge>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">Readiness checklist</CardTitle>
            <SimulatedBadge />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {CHECKLIST.map((item) => {
            const Icon =
              item.status === "complete"
                ? CheckCircle2
                : item.status === "in_progress"
                  ? Clock3
                  : Circle;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-md border border-slate-200 px-3 py-2"
              >
                <div className="flex items-center gap-2 text-sm">
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      item.status === "complete"
                        ? "text-emerald-700"
                        : item.status === "in_progress"
                          ? "text-amber-700"
                          : "text-slate-400"
                    )}
                    aria-hidden
                  />
                  <span className="font-medium text-navy">{item.label}</span>
                </div>
                <Badge
                  variant={
                    item.status === "complete"
                      ? "pass"
                      : item.status === "in_progress"
                        ? "escalate"
                        : "secondary"
                  }
                >
                  {item.status === "complete"
                    ? "Complete"
                    : item.status === "in_progress"
                      ? "In review"
                      : "Pending"}
                </Badge>
              </div>
            );
          })}
          <p className="text-xs text-slate-500">
            Read-only preview of sponsor onboarding. Statuses are synthetic and
            do not change in this demo.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
