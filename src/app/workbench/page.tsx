"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { SimulatedBadge } from "@/components/SimulatedBadge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const POC = [
  {
    id: "POC-01",
    title: "Advisor tenancy",
    detail: "One Wealthfolio instance per advisor with separate data and login.",
  },
  {
    id: "POC-02",
    title: "Identity provider",
    detail: "Vestted IdP fronts advisor instances; no shared credentials across firms.",
  },
  {
    id: "POC-03",
    title: "AGPL boundary",
    detail: "AI service stays outside the AGPL Wealthfolio boundary.",
  },
  {
    id: "POC-04",
    title: "Document grounding",
    detail: "Answers cite approved data-room sources only.",
  },
  {
    id: "POC-05",
    title: "Policy gates",
    detail: "Same consent, eligibility, minimum, conflict, and freshness rules.",
  },
  {
    id: "POC-06",
    title: "Audit export",
    detail: "Reviewer-visible audit trail with CSV export for compliance sampling.",
  },
];

export default function WorkbenchPage() {
  return (
    <div>
      <PageHeader
        title="Advisor Workbench"
        description="Honest Phase 1 plan for Wealthfolio instances behind Vestted identity — not a fake product screen."
        showSimulated={false}
      />

      <p className="mb-4 rounded-md border border-teal/30 bg-white px-3 py-2 text-sm text-slate-700">
        Workbench screens will be real Wealthfolio installations in Phase 1, not
        mockups.
      </p>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">Architecture sketch</CardTitle>
            <SimulatedBadge />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <svg
              viewBox="0 0 720 260"
              className="min-w-[640px] w-full"
              role="img"
              aria-label="Diagram: Vestted identity provider in front of separate Wealthfolio instances per advisor, with AI service outside the AGPL boundary"
            >
              <rect
                x="20"
                y="20"
                width="200"
                height="60"
                rx="6"
                fill="#fff"
                stroke="#0B1F3A"
              />
              <text x="120" y="55" textAnchor="middle" fontSize="13" fill="#0B1F3A">
                Vestted identity provider
              </text>

              <line x1="120" y1="80" x2="120" y2="120" stroke="#64748b" />
              <line x1="120" y1="120" x2="360" y2="120" stroke="#64748b" />
              <line x1="200" y1="120" x2="200" y2="140" stroke="#64748b" />
              <line x1="360" y1="120" x2="360" y2="140" stroke="#64748b" />
              <line x1="520" y1="120" x2="520" y2="140" stroke="#64748b" />
              <line x1="120" y1="120" x2="520" y2="120" stroke="#64748b" />

              {[
                { x: 110, label: "Wealthfolio\nAdvisor A" },
                { x: 270, label: "Wealthfolio\nAdvisor B" },
                { x: 430, label: "Wealthfolio\nAdvisor C" },
              ].map((box) => (
                <g key={box.x}>
                  <rect
                    x={box.x}
                    y="140"
                    width="140"
                    height="70"
                    rx="6"
                    fill="#fff"
                    stroke="#0F766E"
                  />
                  <text
                    x={box.x + 70}
                    y="168"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#0B1F3A"
                  >
                    {box.label.split("\n")[0]}
                  </text>
                  <text
                    x={box.x + 70}
                    y="186"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#0B1F3A"
                  >
                    {box.label.split("\n")[1]}
                  </text>
                </g>
              ))}

              <rect
                x="500"
                y="20"
                width="200"
                height="60"
                rx="6"
                fill="#fff"
                stroke="#b45309"
                strokeDasharray="4 3"
              />
              <text x="600" y="45" textAnchor="middle" fontSize="12" fill="#0B1F3A">
                AI service
              </text>
              <text x="600" y="63" textAnchor="middle" fontSize="11" fill="#64748b">
                Outside AGPL boundary
              </text>
              <line
                x1="500"
                y1="50"
                x2="220"
                y2="50"
                stroke="#b45309"
                strokeDasharray="4 3"
              />

              <text x="20" y="245" fontSize="11" fill="#64748b">
                Separate data and login per advisor instance
              </text>
            </svg>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Proof-of-concept checklist</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {POC.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-start justify-between gap-2 rounded-md border border-slate-200 px-3 py-2"
            >
              <div>
                <p className="font-medium text-navy">
                  {item.id}: {item.title}
                </p>
                <p className="text-sm text-slate-600">{item.detail}</p>
              </div>
              <Badge variant="teal">Phase 1</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
