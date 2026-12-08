"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { GateChips } from "@/components/gates/GateChips";
import { SimulatedBadge } from "@/components/SimulatedBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDemo } from "@/context/DemoContext";
import { allocators, getSponsor, strategies } from "@/data";
import { scoreFit } from "@/lib/fit";
import { hasConsentForPair, runPolicyGates, summarizeGates } from "@/lib/gates";

export function IntelligenceClient() {
  const { state, updateAccessRequest, appendAudit } = useDemo();
  const searchParams = useSearchParams();
  const param = searchParams.get("strategy");
  const initialStrategy =
    param && strategies.some((s) => s.id === param)
      ? param
      : (strategies[0]?.id ?? "");
  const [strategyId, setStrategyId] = useState(initialStrategy);
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [ack, setAck] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (param && strategies.some((s) => s.id === param)) {
      setStrategyId(param);
    }
  }, [param]);

  const strategy = strategies.find((s) => s.id === strategyId) ?? strategies[0];

  const suggestions = useMemo(() => {
    if (!strategy) return [];
    return allocators
      .map((allocator) => {
        const fit = scoreFit(strategy, allocator);
        const hasConsent = hasConsentForPair(
          state.accessRequests,
          strategy.id,
          allocator.id
        );
        const gates = runPolicyGates({
          strategy,
          allocator,
          hasConsent,
        });
        const existing = state.accessRequests.find(
          (r) =>
            r.strategyId === strategy.id && r.allocatorId === allocator.id
        );
        return {
          allocator,
          fit,
          gates,
          summary: summarizeGates(gates),
          existing,
          hasConsent,
        };
      })
      .sort((a, b) => b.fit.score - a.fit.score);
  }, [strategy, state.accessRequests]);

  if (!strategy) {
    return <p>No strategies available.</p>;
  }

  return (
    <div data-tour="intelligence-page">
      <PageHeader
        title="Vesttara Intelligence"
        description="Review rules-based fit scores and policy gates before approving suggested introductions."
      />

      <p className="mb-4 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
        Rules-based matching in this preview. In production, an AI model proposes
        matches and these same rules and a human reviewer decide.
      </p>

      <div className="mb-4 max-w-md space-y-2">
        <Label htmlFor="intel-strategy">Strategy</Label>
        <Select value={strategy.id} onValueChange={setStrategyId}>
          <SelectTrigger id="intel-strategy" data-tour="intel-strategy-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {strategies.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-slate-500">
          Sponsor: {getSponsor(strategy.sponsorId)?.name}
        </p>
      </div>

      <div className="space-y-4">
        {suggestions.map((row) => {
          const key = `${strategy.id}:${row.allocator.id}`;
          const reason = reasons[key] ?? "";
          const acknowledged = ack[key] ?? false;
          const alreadyIntroduced = row.existing?.status === "approved";
          const pending = row.existing?.status === "pending";
          const canApprove =
            !alreadyIntroduced &&
            row.hasConsent &&
            pending &&
            !row.summary.hasBlock &&
            (!row.summary.hasEscalate || acknowledged) &&
            reason.trim().length > 0;

          return (
            <Card
              key={key}
              data-tour={
                row.summary.hasBlock || row.summary.hasEscalate
                  ? "intel-gated-suggestion"
                  : "intel-suggestion"
              }
            >
              <CardHeader className="space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">
                      {row.allocator.name}
                    </CardTitle>
                    <p className="mt-1 text-sm text-slate-600">
                      {row.allocator.type} · {row.allocator.location} ·{" "}
                      {row.allocator.investorStatus}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="teal">
                      Fit {row.fit.score}
                      <span className="sr-only"> out of 100</span>
                    </Badge>
                    <Badge
                      variant={
                        row.summary.worst === "block"
                          ? "block"
                          : row.summary.worst === "escalate"
                            ? "escalate"
                            : "pass"
                      }
                    >
                      {row.summary.worst}
                    </Badge>
                    <SimulatedBadge />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {row.fit.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <GateChips results={row.gates} />
                {!row.hasConsent ? (
                  <p className="text-sm text-red-800">
                    Consent gate blocks introduction until the allocator submits
                    an access request with consent.
                  </p>
                ) : null}
                {alreadyIntroduced ? (
                  <p className="text-sm text-emerald-800">
                    Introduction already approved.
                  </p>
                ) : null}
                {pending && row.hasConsent ? (
                  <div className="space-y-3 rounded-md border border-slate-200 p-3">
                    {row.summary.hasEscalate ? (
                      <div className="flex items-start gap-3">
                        <Checkbox
                          id={`intel-ack-${key}`}
                          checked={acknowledged}
                          onCheckedChange={(v) =>
                            setAck((prev) => ({ ...prev, [key]: v === true }))
                          }
                        />
                        <Label htmlFor={`intel-ack-${key}`}>
                          Acknowledge escalations before approving.
                        </Label>
                      </div>
                    ) : null}
                    <div className="space-y-2">
                      <Label htmlFor={`intel-reason-${key}`}>
                        Approval reason
                      </Label>
                      <Textarea
                        id={`intel-reason-${key}`}
                        value={reason}
                        onChange={(e) =>
                          setReasons((prev) => ({
                            ...prev,
                            [key]: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <Button
                      type="button"
                      disabled={!canApprove}
                      onClick={() => {
                        if (!row.existing) return;
                        updateAccessRequest(row.existing.id, {
                          status: "approved",
                          reason: reason.trim(),
                          escalatedAcknowledged: acknowledged,
                        });
                        appendAudit(
                          "Vestted Compliance",
                          "intelligence_introduction_approved",
                          `Approved suggested introduction ${row.allocator.name} → ${strategy.name}.`
                        );
                      }}
                    >
                      Approve introduction
                    </Button>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
