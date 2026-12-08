"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GateChips } from "@/components/gates/GateChips";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/context/DemoContext";
import { DEMO_ALLOCATOR_ID, getAllocator, getSponsor, getStrategy } from "@/data";
import { buildEspoCrmPayload } from "@/lib/crm";
import { formatDateShort, formatDateTime } from "@/lib/dates";
import { runPolicyGates, summarizeGates } from "@/lib/gates";
import type { AccessRequest } from "@/types";

function sortPending(a: AccessRequest, b: AccessRequest) {
  const aMeridian = a.allocatorId === DEMO_ALLOCATOR_ID ? 0 : 1;
  const bMeridian = b.allocatorId === DEMO_ALLOCATOR_ID ? 0 : 1;
  if (aMeridian !== bMeridian) return aMeridian - bMeridian;
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}

function sortDecided(a: AccessRequest, b: AccessRequest) {
  return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
}

export default function QueuePage() {
  const { state, updateAccessRequest, markCrmSent } = useDemo();
  const { toast } = useToast();
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [ack, setAck] = useState<Record<string, boolean>>({});
  const [crmRequest, setCrmRequest] = useState<AccessRequest | null>(null);

  const { pending, decided } = useMemo(() => {
    const pendingList = state.accessRequests
      .filter((r) => r.status === "pending")
      .sort(sortPending);
    const decidedList = state.accessRequests
      .filter((r) => r.status !== "pending")
      .sort(sortDecided);
    return { pending: pendingList, decided: decidedList };
  }, [state.accessRequests]);

  function renderRequestCard(
    request: AccessRequest,
    options: { isFirstPending: boolean }
  ) {
    const strategy = getStrategy(request.strategyId);
    const allocator = getAllocator(request.allocatorId);
    if (!strategy || !allocator) return null;
    const gates = runPolicyGates({
      strategy,
      allocator,
      hasConsent: request.consent,
    });
    const summary = summarizeGates(gates);
    const reason = reasons[request.id] ?? "";
    const acknowledged = ack[request.id] ?? false;
    const canApprove =
      request.status === "pending" &&
      !summary.hasBlock &&
      (!summary.hasEscalate || acknowledged) &&
      reason.trim().length > 0;
    const canDecline =
      request.status === "pending" && reason.trim().length > 0;

    return (
      <Card
        key={request.id}
        data-tour={
          options.isFirstPending ? "queue-pending-card" : undefined
        }
      >
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <CardTitle className="text-base">{strategy.name}</CardTitle>
              <p className="mt-1 text-sm text-slate-600">
                Allocator: {allocator.name} · {allocator.type} ·{" "}
                {allocator.location}
              </p>
            </div>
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
          </div>
          <p className="text-xs text-slate-500">
            {request.status === "pending"
              ? `Requested ${formatDateShort(request.createdAt)}`
              : request.status === "approved"
                ? `Requested ${formatDateShort(request.createdAt)} · Approved ${formatDateShort(request.updatedAt)}`
                : `Requested ${formatDateShort(request.createdAt)} · Declined ${formatDateShort(request.updatedAt)}`}
            {" · "}
            Consent: {request.consent ? "Yes" : "No"}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Policy gates
            </p>
            <GateChips results={gates} />
          </div>

          {request.status === "pending" ? (
            <div className="space-y-3" data-tour="review-actions">
              {summary.hasEscalate ? (
                <div className="flex items-start gap-3 rounded-md border border-amber-200 bg-amber-50 p-3">
                  <Checkbox
                    id={`ack-${request.id}`}
                    checked={acknowledged}
                    onCheckedChange={(v) =>
                      setAck((prev) => ({
                        ...prev,
                        [request.id]: v === true,
                      }))
                    }
                    data-tour="escalate-ack"
                  />
                  <Label
                    htmlFor={`ack-${request.id}`}
                    className="leading-snug"
                  >
                    I acknowledge escalated gate findings and accept
                    responsibility for proceeding.
                  </Label>
                </div>
              ) : null}
              {summary.hasBlock ? (
                <p className="text-sm text-red-800">
                  Blocked requests cannot be approved. Decline with a written
                  reason, or wait until blocking conditions clear.
                </p>
              ) : null}
              <div className="space-y-2">
                <Label htmlFor={`reason-${request.id}`}>
                  Decision reason (required)
                </Label>
                <Textarea
                  id={`reason-${request.id}`}
                  data-tour="decision-reason"
                  value={reason}
                  onChange={(e) =>
                    setReasons((prev) => ({
                      ...prev,
                      [request.id]: e.target.value,
                    }))
                  }
                  placeholder="Document why you approve or decline…"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  data-tour="approve-request"
                  disabled={!canApprove}
                  onClick={() => {
                    updateAccessRequest(request.id, {
                      status: "approved",
                      reason: reason.trim(),
                      escalatedAcknowledged: acknowledged,
                    });
                    toast(
                      `Introduction approved, documents unlocked for ${allocator.name}.`
                    );
                  }}
                >
                  Approve
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={!canDecline}
                  onClick={() => {
                    updateAccessRequest(request.id, {
                      status: "declined",
                      reason: reason.trim(),
                    });
                    toast(`Introduction declined for ${allocator.name}.`);
                  }}
                >
                  Decline
                </Button>
              </div>
            </div>
          ) : null}

          {request.status === "approved" ? (
            <div className="space-y-2">
              <p className="text-sm text-slate-600">Reason: {request.reason}</p>
              <Button
                type="button"
                variant="teal"
                size="sm"
                data-tour="send-crm"
                onClick={() => setCrmRequest(request)}
              >
                Send to CRM (simulated)
              </Button>
              {request.crmSentAt ? (
                <p className="text-xs text-slate-500">
                  Last simulated send: {formatDateTime(request.crmSentAt)}
                </p>
              ) : null}
            </div>
          ) : null}

          {request.status === "declined" ? (
            <p className="text-sm text-slate-600">Reason: {request.reason}</p>
          ) : null}
        </CardContent>
      </Card>
    );
  }

  return (
    <div data-tour="queue-page">
      <PageHeader
        title="Access requests"
        description="Review pending introductions with consent and policy gate results; approve or decline with a reason."
      />

      <section className="mb-8">
        <h2 className="mb-3 text-sm font-semibold text-navy">
          Pending ({pending.length})
        </h2>
        <div className="space-y-4">
          {pending.length === 0 ? (
            <p className="text-sm text-slate-600">No pending requests.</p>
          ) : (
            pending.map((request, index) =>
              renderRequestCard(request, { isFirstPending: index === 0 })
            )
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold text-navy">
          Decided ({decided.length})
        </h2>
        <div className="space-y-4">
          {decided.length === 0 ? (
            <p className="text-sm text-slate-600">No decided requests yet.</p>
          ) : (
            decided.map((request) =>
              renderRequestCard(request, { isFirstPending: false })
            )
          )}
        </div>
      </section>

      <Dialog
        open={!!crmRequest}
        onOpenChange={(open) => {
          if (!open) setCrmRequest(null);
        }}
      >
        <DialogContent className="max-w-2xl" data-tour="crm-modal">
          <DialogHeader>
            <DialogTitle>Send to CRM (simulated)</DialogTitle>
            <DialogDescription>
              JSON contact and opportunity payload that would post to EspoCRM’s
              REST API. No network call is made.
            </DialogDescription>
          </DialogHeader>
          {crmRequest ? (
            <pre className="max-h-[50vh] overflow-auto rounded-md border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
              {JSON.stringify(
                (() => {
                  const strategy = getStrategy(crmRequest.strategyId);
                  const allocator = getAllocator(crmRequest.allocatorId);
                  if (!strategy || !allocator) return {};
                  return buildEspoCrmPayload({
                    request: crmRequest,
                    allocator,
                    strategy,
                    sponsorName: getSponsor(strategy.sponsorId)?.name ?? "",
                  });
                })(),
                null,
                2
              )}
            </pre>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setCrmRequest(null)}
            >
              Close
            </Button>
            <Button
              type="button"
              data-tour="confirm-crm-send"
              onClick={() => {
                if (crmRequest) markCrmSent(crmRequest.id);
                setCrmRequest(null);
              }}
            >
              Log CRM send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}