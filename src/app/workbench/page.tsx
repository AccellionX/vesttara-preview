"use client";

import { PageHeader } from "@/components/layout/PageHeader";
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
        title="Advisor Workbench, Phase 1 plan"
        description="Each advisor gets a real Wealthfolio installation with separate data and login."
        showSimulated={false}
      />

      <p className="mb-4 rounded-md border border-teal/30 bg-white px-3 py-2 text-sm text-slate-700">
        Workbench screens will be real Wealthfolio installations in Phase 1, not
        mockups.
      </p>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Architecture sketch</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <svg
              viewBox="0 0 760 320"
              className="min-w-[680px] w-full"
              role="img"
              aria-label="Diagram: Vestted identity provider connects marketplace, CRM, and separate Wealthfolio advisor instances; AI connects through a read-only adapter"
            >
              <rect
                x="280"
                y="16"
                width="200"
                height="52"
                rx="6"
                fill="#fff"
                stroke="#0B1F3A"
              />
              <text x="380" y="46" textAnchor="middle" fontSize="12" fill="#0B1F3A">
                Vestted identity provider
              </text>

              <rect
                x="40"
                y="16"
                width="160"
                height="52"
                rx="6"
                fill="#fff"
                stroke="#0F766E"
              />
              <text x="120" y="46" textAnchor="middle" fontSize="12" fill="#0B1F3A">
                Fund marketplace
              </text>
              <line x1="200" y1="42" x2="280" y2="42" stroke="#64748b" />

              <rect
                x="560"
                y="16"
                width="160"
                height="52"
                rx="6"
                fill="#fff"
                stroke="#0F766E"
              />
              <text x="640" y="46" textAnchor="middle" fontSize="12" fill="#0B1F3A">
                EspoCRM
              </text>
              <line x1="480" y1="42" x2="560" y2="42" stroke="#64748b" />

              <line x1="380" y1="68" x2="380" y2="108" stroke="#64748b" />
              <line x1="200" y1="108" x2="560" y2="108" stroke="#64748b" />
              <line x1="200" y1="108" x2="200" y2="128" stroke="#64748b" />
              <line x1="380" y1="108" x2="380" y2="128" stroke="#64748b" />
              <line x1="560" y1="108" x2="560" y2="128" stroke="#64748b" />

              {[
                { x: 130, label: "Wealthfolio\nAdvisor A" },
                { x: 310, label: "Wealthfolio\nAdvisor B" },
                { x: 490, label: "Wealthfolio\nAdvisor C" },
              ].map((box) => (
                <g key={box.x}>
                  <rect
                    x={box.x}
                    y="128"
                    width="140"
                    height="70"
                    rx="6"
                    fill="#fff"
                    stroke="#0F766E"
                  />
                  <text
                    x={box.x + 70}
                    y="156"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#0B1F3A"
                  >
                    {box.label.split("\n")[0]}
                  </text>
                  <text
                    x={box.x + 70}
                    y="174"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#0B1F3A"
                  >
                    {box.label.split("\n")[1]}
                  </text>
                </g>
              ))}

              <rect
                x="310"
                y="228"
                width="140"
                height="44"
                rx="6"
                fill="#fff"
                stroke="#64748b"
                strokeDasharray="4 3"
              />
              <text x="380" y="254" textAnchor="middle" fontSize="11" fill="#0B1F3A">
                Read-only adapter
              </text>

              <rect
                x="560"
                y="214"
                width="180"
                height="58"
                rx="6"
                fill="#fff"
                stroke="#b45309"
                strokeDasharray="4 3"
              />
              <text x="650" y="238" textAnchor="middle" fontSize="12" fill="#0B1F3A">
                AI service
              </text>
              <text x="650" y="256" textAnchor="middle" fontSize="10" fill="#64748b">
                Outside AGPL boundary
              </text>

              <line x1="560" y1="243" x2="450" y2="250" stroke="#b45309" strokeDasharray="4 3" />
              <line x1="380" y1="228" x2="380" y2="198" stroke="#64748b" strokeDasharray="4 3" />
              <line x1="380" y1="198" x2="200" y2="163" stroke="#64748b" strokeDasharray="4 3" />
              <line x1="380" y1="198" x2="380" y2="163" stroke="#64748b" strokeDasharray="4 3" />
              <line x1="380" y1="198" x2="560" y2="163" stroke="#64748b" strokeDasharray="4 3" />
              <line x1="650" y1="214" x2="650" y2="198" stroke="#b45309" strokeDasharray="4 3" />
              <line x1="650" y1="198" x2="380" y2="198" stroke="#b45309" strokeDasharray="4 3" />

              <text x="40" y="305" fontSize="11" fill="#64748b">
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