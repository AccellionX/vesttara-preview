"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { SimulatedBadge } from "@/components/SimulatedBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  allocators,
  createInitialDemoState,
  sponsors,
  strategies,
} from "@/data";
import { useDemo } from "@/context/DemoContext";
import { PASSING_GATE_TESTS } from "@/lib/gateTestCount";

export default function AboutPage() {
  const { state, hydrated } = useDemo();
  const seed = createInitialDemoState();

  return (
    <div>
      <PageHeader
        title="About this demo"
        description="What is real, what is simulated, and what production adds after discovery."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">What is real</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-700">
            <ul className="list-disc space-y-1 pl-5">
              <li>Typed domain model and fixtures under /data</li>
              <li>Pure policy gate functions with unit tests</li>
              <li>Deterministic fit scoring and document-grounded search</li>
              <li>Clickable multi-role workflows with local persistence</li>
              <li>
                Passing gate tests:{" "}
                <span className="num font-semibold">{PASSING_GATE_TESTS}</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle className="text-base">What is simulated</CardTitle>
              <SimulatedBadge />
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-700">
            <ul className="list-disc space-y-1 pl-5">
              <li>All sponsors, strategies, allocators, and documents</li>
              <li>Engagement KPIs, funnel, and CRM send (no network)</li>
              <li>Approvals, declines, and audit trail storage in the browser</li>
              <li>Ask the data room keyword grounding (not a live LLM)</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">What production adds</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-700">
            <ul className="list-disc space-y-1 pl-5">
              <li>Authentication and server-enforced permissions</li>
              <li>Persistent audit records outside the browser</li>
              <li>Compliance-approved rule configuration</li>
              <li>A live AI model behind the same source and gate rules</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Fixture snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-slate-700">
            <p>
              Sponsors: <span className="num font-medium">{sponsors.length}</span>
            </p>
            <p>
              Strategies:{" "}
              <span className="num font-medium">{strategies.length}</span>
            </p>
            <p>
              Allocators:{" "}
              <span className="num font-medium">{allocators.length}</span>
            </p>
            <p>
              Seed engagement events:{" "}
              <span className="num font-medium">
                {seed.engagementEvents.length}
              </span>
            </p>
            <p>
              Live audit events:{" "}
              <span className="num font-medium">
                {hydrated ? state.auditEvents.length : "…"}
              </span>
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardContent className="space-y-3 pt-6 text-sm text-slate-700">
          <p>
            Built from Vestted’s RFP and public Vesttara materials; to be aligned
            with Vestted’s wireframes during discovery.
          </p>
          <p>
            Preview built in React/TypeScript, the same stack as Wealthfolio
            add-ons. Production follows Vestted’s chosen stack (Laravel/MySQL per
            the v6 memo) unless discovery shows a reason to change.
          </p>
          <p>
            This repository can be transferred to Vestted’s GitHub organisation at
            any time.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
