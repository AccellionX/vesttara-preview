"use client";

import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useDemo } from "@/context/DemoContext";
import { DEMO_ALLOCATOR_ID, getStrategy } from "@/data";
import { formatDateShort } from "@/lib/dates";

const statusVariant = {
  pending: "escalate",
  approved: "pass",
  declined: "block",
} as const;

export default function MyRequestsPage() {
  const { state } = useDemo();
  const mine = state.accessRequests
    .filter((r) => r.allocatorId === DEMO_ALLOCATOR_ID)
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

  return (
    <div data-tour="my-requests-page">
      <PageHeader
        title="My requests"
        description="Follow each access request through pending, approved, or declined."
      />

      {mine.length === 0 ? (
        <Card>
          <CardContent className="space-y-3 pt-6 text-sm text-slate-600">
            <p>You have not submitted any access requests yet.</p>
            <Link
              href="/allocator/marketplace"
              className="font-medium text-teal underline-offset-2 hover:underline"
            >
              Browse the marketplace
            </Link>
          </CardContent>
        </Card>
      ) : (
        <ol className="space-y-4">
          {mine.map((request) => {
            const strategy = getStrategy(request.strategyId);
            return (
              <li key={request.id}>
                <Card>
                  <CardContent className="space-y-3 pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium text-navy">
                        {strategy?.name ?? "Strategy"}
                      </p>
                      <Badge variant={statusVariant[request.status]}>
                        {request.status}
                      </Badge>
                    </div>
                    <ol className="relative space-y-3 border-l border-slate-200 pl-4 text-sm">
                      <li>
                        <p className="font-medium text-navy">
                          Requested {formatDateShort(request.createdAt)}
                        </p>
                        <p className="text-slate-600">Consent recorded</p>
                      </li>
                      {request.status === "pending" ? (
                        <li>
                          <p className="font-medium text-amber-800">
                            Under Vestted review
                          </p>
                          <p className="text-slate-600">
                            Policy gates and a human reviewer decide next.
                          </p>
                        </li>
                      ) : null}
                      {request.status === "approved" ? (
                        <li>
                          <p className="font-medium text-emerald-800">
                            Approved {formatDateShort(request.updatedAt)}
                          </p>
                          <p className="text-slate-600">{request.reason}</p>
                          <Link
                            href={`/allocator/strategy/${request.strategyId}`}
                            className="text-teal underline-offset-2 hover:underline"
                          >
                            Open unlocked document room
                          </Link>
                        </li>
                      ) : null}
                      {request.status === "declined" ? (
                        <li>
                          <p className="font-medium text-red-800">
                            Declined {formatDateShort(request.updatedAt)}
                          </p>
                          <p className="text-slate-600">{request.reason}</p>
                        </li>
                      ) : null}
                    </ol>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}