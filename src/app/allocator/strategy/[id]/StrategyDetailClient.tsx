"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Lock,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDemo } from "@/context/DemoContext";
import { DEMO_ALLOCATOR_ID, getSponsor } from "@/data";
import { askDataRoom } from "@/lib/askDataRoom";
import { formatDateShort, titleCaseLabel } from "@/lib/dates";
import { highlightMatches } from "@/lib/highlight";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { InterestStatus, Strategy, StrategyDocument } from "@/types";

const INTEREST_OPTIONS: InterestStatus[] = [
  "Indication of Interest",
  "Evaluating",
  "Monitoring",
  "Pass",
];

export function StrategyDetailClient({ strategy }: { strategy: Strategy }) {
  const {
    state,
    setInterestStatus,
    createAccessRequest,
    logDocumentOpen,
    logQuestionAsked,
    addEngagement,
  } = useDemo();

  const sponsor = getSponsor(strategy.sponsorId);
  const [requestOpen, setRequestOpen] = useState(false);
  const [consent, setConsent] = useState(false);
  const [viewerDoc, setViewerDoc] = useState<StrategyDocument | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<ReturnType<typeof askDataRoom> | null>(
    null
  );

  const viewedRef = useRef<string | null>(null);
  useEffect(() => {
    if (viewedRef.current === strategy.id) return;
    viewedRef.current = strategy.id;
    addEngagement(strategy.id, "view");
    // intentionally once per strategy mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [strategy.id]);

  const myRequest = useMemo(
    () =>
      state.accessRequests.find(
        (r) =>
          r.strategyId === strategy.id && r.allocatorId === DEMO_ALLOCATOR_ID
      ),
    [state.accessRequests, strategy.id]
  );

  const approved = myRequest?.status === "approved";
  const pending = myRequest?.status === "pending";
  const declined = myRequest?.status === "declined";

  const interest =
    state.interestStatuses.find(
      (r) =>
        r.strategyId === strategy.id && r.allocatorId === DEMO_ALLOCATOR_ID
    )?.status ?? "";

  const anonymisedIoiCount = state.interestStatuses.filter(
    (r) =>
      r.strategyId === strategy.id && r.status === "Indication of Interest"
  ).length;

  const SUGGESTED_QUESTIONS = [
    { text: "What is the management fee?", tour: "suggested-q-fee" },
    { text: "What are the redemption terms?", tour: "suggested-q-redemption" },
    { text: "What are the key risks?", tour: "suggested-q-risks" },
  ] as const;

  function handleAsk(overrideQuestion?: string) {
    const q = (overrideQuestion ?? question).trim();
    if (!q) return;
    if (overrideQuestion !== undefined) {
      setQuestion(overrideQuestion);
    }
    const result = askDataRoom(q, strategy.documents);
    setAnswer(result);
    logQuestionAsked(
      strategy.id,
      q,
      result.found
        ? `${result.answer} ${result.quote ?? ""}`
        : result.answer
    );
  }

  return (
    <div data-tour="strategy-detail-page">
      <PageHeader
        title={strategy.name}
        description="Review overview and illustrative terms, set interest status, request access, and use the gated document room."
        actions={
          <Button asChild variant="outline" size="sm">
            <Link href="/allocator/marketplace">Back to marketplace</Link>
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        <Badge variant="secondary">{titleCaseLabel(strategy.category)}</Badge>
        <Badge variant="outline">{strategy.jurisdiction}</Badge>
        <Badge variant="outline">{titleCaseLabel(strategy.eligibility)}</Badge>
        {strategy.affiliatedWithVestted ? (
          <Badge variant="escalate">Affiliated with Vestted</Badge>
        ) : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-700">
            <p>{strategy.summary}</p>
            <p>
              Interest statuses are shared with the sponsor only as anonymised
              counts. Current Indication of Interest count for this strategy:{" "}
              <span className="num font-medium">{anonymisedIoiCount}</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Sponsor profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-700">
            <p className="font-medium text-navy">{sponsor?.name}</p>
            <p>{sponsor?.description}</p>
            <p>
              HQ: {sponsor?.headquarters} · Founded {sponsor?.foundedYear}
            </p>
            <p>AUM: {sponsor?.aumLabel}</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2" data-tour="illustrative-terms">
          <CardHeader>
            <CardTitle className="text-base">Illustrative terms</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-3 sm:grid-cols-2 text-sm">
              <div>
                <dt className="text-slate-500">Illustrative return</dt>
                <dd className="font-medium">
                  {strategy.targetReturnRange.replace(
                    /\s*\(illustrative\)\s*$/i,
                    ""
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Minimum</dt>
                <dd className="font-medium tabular-nums">
                  {formatCurrency(strategy.minimumInvestment)}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Fees</dt>
                <dd className="font-medium">{strategy.fees}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Liquidity</dt>
                <dd className="font-medium">{strategy.liquidityTerms}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Eligibility</dt>
                <dd className="font-medium">
                  {titleCaseLabel(strategy.eligibility)}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card data-tour="interest-status">
          <CardHeader>
            <CardTitle className="text-base">Interest status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Label htmlFor="interest-select">Your firm’s status</Label>
            <Select
              value={interest || undefined}
              onValueChange={(v) =>
                setInterestStatus(strategy.id, v as InterestStatus)
              }
            >
              <SelectTrigger id="interest-select">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {INTEREST_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-slate-500">
              Sponsors see anonymised counts only — not your firm’s identity for
              interest status.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4" data-tour="request-access-section">
        <CardHeader>
          <CardTitle className="text-base">Request access</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {!myRequest ? (
            <>
              <p className="text-slate-600">
                Request Vestted review to unlock the document room for this
                strategy. Consent is required before details are shared with the
                sponsor.
              </p>
              <Button
                type="button"
                data-tour="open-request-access"
                onClick={() => {
                  setConsent(false);
                  setRequestOpen(true);
                }}
              >
                Request access
              </Button>
            </>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant={
                  approved ? "pass" : declined ? "block" : "escalate"
                }
              >
                {myRequest.status}
              </Badge>
              <span className="text-slate-600">
                {pending
                  ? `Requested ${formatDateShort(myRequest.createdAt)}`
                  : approved
                    ? `Requested ${formatDateShort(myRequest.createdAt)} · Approved ${formatDateShort(myRequest.updatedAt)}`
                    : `Requested ${formatDateShort(myRequest.createdAt)} · Declined ${formatDateShort(myRequest.updatedAt)}`}
              </span>
              {pending ? (
                <span className="text-slate-500">Awaiting Vestted review.</span>
              ) : null}
              {declined ? (
                <span className="text-slate-500">
                  Reason: {myRequest.reason || "Not provided"}
                </span>
              ) : null}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="mt-4" data-tour="document-room">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="text-base">Document room</CardTitle>
            {!approved ? (
              <Badge variant="outline" className="gap-1">
                <Lock className="h-3 w-3" aria-hidden />
                Locked until approved
              </Badge>
            ) : (
              <Badge variant="pass" className="gap-1">
                <ShieldCheck className="h-3 w-3" aria-hidden />
                Unlocked
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {strategy.documents.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 px-3 py-2"
            >
              <div className="flex items-center gap-2 text-sm">
                {approved ? (
                  <FileText className="h-4 w-4 text-teal" aria-hidden />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" aria-hidden />
                )}
                <div>
                  <p className="font-medium text-navy">{doc.name}</p>
                  <p className="text-xs text-slate-500">
                    Last updated {formatDate(doc.lastUpdated)}
                  </p>
                </div>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={!approved}
                data-tour={approved ? "open-document" : undefined}
                onClick={() => {
                  if (!approved) return;
                  setViewerDoc(doc);
                  logDocumentOpen(strategy.id, doc.name);
                }}
              >
                {approved ? "Open" : "Locked"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {approved ? (
        <Card className="mt-4" data-tour="ask-data-room">
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <MessageSquareText className="h-4 w-4 text-teal" aria-hidden />
              <CardTitle className="text-base">Ask the data room</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-slate-500">
              Grounded answers from approved sources only. In production, an LLM
              answers behind the same source rules.
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map(({ text, tour }) => (
                <Button
                  key={tour}
                  type="button"
                  variant="outline"
                  size="sm"
                  data-tour={tour}
                  onClick={() => handleAsk(text)}
                >
                  {text}
                </Button>
              ))}
            </div>
            <div className="space-y-2">
              <Label htmlFor="data-room-question">Question</Label>
              <Input
                id="data-room-question"
                data-tour="data-room-question"
                placeholder="e.g. What is the management fee?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAsk();
                  }
                }}
              />
            </div>
            <Button
              type="button"
              data-tour="ask-data-room-submit"
              disabled={!question.trim()}
              onClick={() => handleAsk()}
            >
              Search approved documents
            </Button>
            {answer ? (
              <div
                className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm"
                data-tour="data-room-answer"
              >
                {!answer.found ? (
                  <p>{answer.answer}</p>
                ) : (
                  <div className="space-y-2">
                    <p className="font-medium text-navy">{answer.answer}</p>
                    <blockquote className="border-l-2 border-teal pl-3 text-slate-700">
                      “{highlightMatches(answer.quote ?? "", question)}”
                    </blockquote>
                    <p className="text-xs text-slate-500">
                      Source: {answer.sourceName} · {answer.sourceDate}
                    </p>
                  </div>
                )}
              </div>
            ) : null}
          </CardContent>
        </Card>
      ) : null}

      <Dialog open={requestOpen} onOpenChange={setRequestOpen}>
        <DialogContent data-tour="request-access-modal">
          <DialogHeader>
            <DialogTitle>Request access</DialogTitle>
            <DialogDescription>
              Vestted will review consent and policy gates before sharing your
              firm’s details with {sponsor?.name ?? "the sponsor"}.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-start gap-3 rounded-md border border-slate-200 p-3">
            <Checkbox
              id="consent-checkbox"
              checked={consent}
              onCheckedChange={(v) => setConsent(v === true)}
              data-tour="consent-checkbox"
            />
            <Label htmlFor="consent-checkbox" className="leading-snug">
              I consent to Vestted sharing my firm’s details with this sponsor
            </Label>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setRequestOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              data-tour="submit-access-request"
              disabled={!consent}
              onClick={() => {
                createAccessRequest(strategy.id, true);
                setRequestOpen(false);
                setConsent(false);
              }}
            >
              Submit request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!viewerDoc}
        onOpenChange={(open) => {
          if (!open) setViewerDoc(null);
        }}
      >
        <DialogContent className="max-w-2xl" data-tour="document-viewer">
          <DialogHeader>
            <DialogTitle>{viewerDoc?.name}</DialogTitle>
            <DialogDescription>
              Last updated {viewerDoc ? formatDate(viewerDoc.lastUpdated) : ""}
            </DialogDescription>
          </DialogHeader>
          <div className="relative max-h-[50vh] overflow-y-auto rounded-md border border-slate-200 bg-white p-4">
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden
            >
              <p className="rotate-[-18deg] text-2xl font-semibold uppercase tracking-widest text-slate-300/80">
                Confidential - synthetic
              </p>
            </div>
            <div className="relative space-y-3 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
              {viewerDoc?.text}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
