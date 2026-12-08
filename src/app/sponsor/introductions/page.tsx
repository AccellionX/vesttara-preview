"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { SimulatedBadge } from "@/components/SimulatedBadge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDemo } from "@/context/DemoContext";
import {
  allocators,
  getAllocator,
  getStrategiesBySponsor,
  getStrategy,
} from "@/data";
import { DEMO_SPONSOR_ID } from "@/data/seed";
import { countFittingAllocators } from "@/lib/fit";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function IntroductionsPage() {
  const { state } = useDemo();
  const myStrategies = getStrategiesBySponsor(DEMO_SPONSOR_ID);
  const strategyIds = new Set(myStrategies.map((s) => s.id));
  const requests = state.accessRequests
    .filter((r) => strategyIds.has(r.strategyId))
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

  return (
    <div data-tour="introductions-page">
      <PageHeader
        title="Introductions"
        description="See approved allocator details; pending stay anonymised; declined never reveal identity."
      />

      <div className="mb-6 grid gap-3 md:grid-cols-2">
        {myStrategies.map((strategy) => {
          const fitCount = countFittingAllocators(strategy, allocators, 60);
          return (
            <Card key={strategy.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{strategy.name}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">
                <p>
                  <span className="num font-semibold text-navy">{fitCount}</span>{" "}
                  allocators fit this strategy{" "}
                  <SimulatedBadge className="ml-1 align-middle" />
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Anonymised count from Vesttara Intelligence (fit score ≥ 60).
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="space-y-4">
        {requests.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-sm text-slate-600">
              No introductions yet for your strategies.
            </CardContent>
          </Card>
        ) : (
          requests.map((request) => {
            const strategy = getStrategy(request.strategyId);
            const allocator = getAllocator(request.allocatorId);

            return (
              <Card key={request.id} data-tour="introduction-card">
                <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
                  <div>
                    <CardTitle className="text-base">
                      {strategy?.name ?? request.strategyId}
                    </CardTitle>
                    <p className="mt-1 text-xs text-slate-500">
                      Updated {formatDate(request.updatedAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        request.status === "approved"
                          ? "pass"
                          : request.status === "declined"
                            ? "block"
                            : "escalate"
                      }
                    >
                      {request.status}
                    </Badge>
                    <SimulatedBadge />
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-slate-700">
                  {request.status === "approved" && allocator ? (
                    <dl className="grid gap-2 sm:grid-cols-2">
                      <div>
                        <dt className="text-slate-500">Allocator</dt>
                        <dd className="font-medium">{allocator.name}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Type / location</dt>
                        <dd>
                          {allocator.type} · {allocator.location}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Investor status</dt>
                        <dd className="capitalize">{allocator.investorStatus}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Typical ticket</dt>
                        <dd className="num">
                          {formatCurrency(allocator.ticketRange.min)} –{" "}
                          {formatCurrency(allocator.ticketRange.max)}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-slate-500">Reviewer reason</dt>
                        <dd>{request.reason}</dd>
                      </div>
                    </dl>
                  ) : null}

                  {request.status === "pending" ? (
                    <p className="font-medium text-amber-900">
                      Under Vestted review
                    </p>
                  ) : null}

                  {request.status === "declined" ? (
                    <p className="text-slate-600">
                      Introduction declined. Allocator identity is not disclosed
                      to the sponsor.
                    </p>
                  ) : null}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
