"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { cleanAuditDetail, plainAuditAction } from "@/lib/auditLabels";
import { formatDateTime } from "@/lib/dates";

function toCsv(
  rows: { at: string; actor: string; action: string; detail: string }[]
) {
  const header = ["at", "actor", "action", "detail"];
  const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines = [
    header.join(","),
    ...rows.map((r) =>
      [r.at, r.actor, r.action, r.detail].map(escape).join(",")
    ),
  ];
  return lines.join("\n");
}

export default function AuditPage() {
  const { state } = useDemo();
  const [actor, setActor] = useState("all");
  const [action, setAction] = useState("all");
  const [query, setQuery] = useState("");

  const actors = useMemo(
    () => Array.from(new Set(state.auditEvents.map((e) => e.actor))).sort(),
    [state.auditEvents]
  );
  const actions = useMemo(
    () => Array.from(new Set(state.auditEvents.map((e) => e.action))).sort(),
    [state.auditEvents]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.auditEvents
      .filter((e) => {
        const matchActor = actor === "all" || e.actor === actor;
        const matchAction = action === "all" || e.action === action;
        const detail = cleanAuditDetail(e.detail);
        const label = plainAuditAction(e.action);
        const matchQuery =
          !q ||
          detail.toLowerCase().includes(q) ||
          label.toLowerCase().includes(q) ||
          e.action.toLowerCase().includes(q) ||
          e.actor.toLowerCase().includes(q);
        return matchActor && matchAction && matchQuery;
      })
      .sort(
        (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()
      );
  }, [state.auditEvents, actor, action, query]);

  function exportCsv() {
    const csv = toCsv(
      filtered.map((e) => ({
        at: e.at,
        actor: e.actor,
        action: plainAuditAction(e.action),
        detail: cleanAuditDetail(e.detail),
      }))
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vesttara-preview-audit.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div data-tour="audit-page">
      <PageHeader
        title="Audit trail"
        description="Filter every simulated action across roles and export CSV."
        actions={
          <Button
            type="button"
            variant="teal"
            size="sm"
            data-tour="export-csv"
            onClick={exportCsv}
            disabled={filtered.length === 0}
          >
            <Download className="h-3.5 w-3.5" aria-hidden />
            Export CSV
          </Button>
        }
      />

      <Card className="mb-4">
        <CardContent className="grid gap-4 pt-6 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="audit-actor">Actor</Label>
            <Select value={actor} onValueChange={setActor}>
              <SelectTrigger id="audit-actor">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All actors</SelectItem>
                {actors.map((a) => (
                  <SelectItem key={a} value={a}>
                    {a}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="audit-action">Action</Label>
            <Select value={action} onValueChange={setAction}>
              <SelectTrigger id="audit-action">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All actions</SelectItem>
                {actions.map((a) => (
                  <SelectItem key={a} value={a}>
                    {plainAuditAction(a)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="audit-search">Search detail</Label>
            <Input
              id="audit-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search audit detail"
            />
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-sm text-slate-600">
            No audit events match these filters.
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-2 font-semibold">When</th>
                <th className="px-3 py-2 font-semibold">Actor</th>
                <th className="px-3 py-2 font-semibold">Action</th>
                <th className="px-3 py-2 font-semibold">Detail</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((event) => (
                <tr key={event.id} className="border-t border-slate-100">
                  <td className="whitespace-nowrap px-3 py-2 text-slate-600">
                    {formatDateTime(event.at)}
                  </td>
                  <td className="px-3 py-2 font-medium text-navy">
                    {event.actor}
                  </td>
                  <td className="px-3 py-2 text-slate-700">
                    {plainAuditAction(event.action)}
                  </td>
                  <td className="px-3 py-2 text-slate-600">
                    {cleanAuditDetail(event.detail)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}