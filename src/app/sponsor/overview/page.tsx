"use client";

import { Info } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip as UiTooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDemo } from "@/context/DemoContext";
import { getDemoSponsor, getStrategiesBySponsor, strategies } from "@/data";
import { DEMO_SPONSOR_ID } from "@/data/seed";
import {
  computeFunnel,
  computeSponsorKpis,
  engagementByWeek,
  engagementChartTicks,
  perStrategyBreakdown,
} from "@/lib/sponsorMetrics";

const KPI_DEFS = [
  {
    key: "views" as const,
    label: "Views",
    definition: "Strategy detail or marketplace view events on your listings.",
  },
  {
    key: "watchlists" as const,
    label: "Watchlists",
    definition: "Times allocators added one of your strategies to a watchlist.",
  },
  {
    key: "indications" as const,
    label: "Indications of interest",
    definition:
      "Anonymised count of allocators marking Indication of Interest.",
  },
  {
    key: "accessRequests" as const,
    label: "Access requests",
    definition: "Access requests submitted against your strategies.",
  },
  {
    key: "approvedIntroductions" as const,
    label: "Approved introductions",
    definition: "Access requests Vestted approved for introduction.",
  },
];

export default function SponsorOverviewPage() {
  const { state } = useDemo();
  const sponsor = getDemoSponsor();
  const strategyIds = getStrategiesBySponsor(DEMO_SPONSOR_ID).map((s) => s.id);
  const kpis = computeSponsorKpis({
    events: state.engagementEvents,
    interests: state.interestStatuses,
    requests: state.accessRequests,
    strategyIds,
  });
  const chartData = engagementByWeek(state.engagementEvents, strategyIds);
  const chartTicks = engagementChartTicks(chartData);
  const funnel = computeFunnel({
    events: state.engagementEvents,
    interests: state.interestStatuses,
    requests: state.accessRequests,
    strategyIds,
  });
  const breakdown = perStrategyBreakdown({
    strategies,
    events: state.engagementEvents,
    interests: state.interestStatuses,
    requests: state.accessRequests,
  });

  return (
    <div data-tour="sponsor-overview-page">
      <PageHeader
        title="Sponsor overview"
        description={`Inspect engagement KPIs, the 60-day chart, distribution funnel, and per-strategy breakdown for ${sponsor.name}.`}
      />

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {KPI_DEFS.map((kpi) => (
          <Card key={kpi.key} data-tour={`kpi-${kpi.key}`}>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                {kpi.label}
              </CardTitle>
              <UiTooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="rounded text-slate-400 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                    aria-label={`Definition: ${kpi.label}`}
                  >
                    <Info className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>{kpi.definition}</TooltipContent>
              </UiTooltip>
            </CardHeader>
            <CardContent>
              <p className="num text-2xl font-semibold text-navy">
                {kpis[kpi.key]}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <Card data-tour="engagement-chart">
          <CardHeader>
            <CardTitle className="text-base">
              60-day engagement (7-day avg)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="date"
                  ticks={chartTicks}
                  tickFormatter={(value: string) => {
                    const point = chartData.find((d) => d.date === value);
                    return point?.label ?? value;
                  }}
                  tick={{ fontSize: 10 }}
                  minTickGap={8}
                />
                <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                <Tooltip
                  labelFormatter={(value) => {
                    if (typeof value !== "string") return value;
                    const point = chartData.find((d) => d.date === value);
                    return point?.label ?? value;
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="views"
                  name="Views"
                  stroke="#0B1F3A"
                  fill="#0B1F3A"
                  fillOpacity={0.15}
                  connectNulls
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="watchlists"
                  name="Watchlists"
                  stroke="#0F766E"
                  fill="#0F766E"
                  fillOpacity={0.2}
                  connectNulls
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="accessRequests"
                  name="Access requests"
                  stroke="#b45309"
                  fill="#b45309"
                  fillOpacity={0.15}
                  connectNulls
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card data-tour="distribution-funnel">
          <CardHeader>
            <CardTitle className="text-base">Distribution funnel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {funnel.map((stage) => {
              const max = funnel[0]?.count || 1;
              const width = Math.max(8, Math.round((stage.count / max) * 100));
              return (
                <div key={stage.name}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium text-navy">{stage.name}</span>
                    <span className="num text-slate-700">
                      {stage.count}
                      {stage.conversionPct !== null
                        ? ` · ${stage.conversionPct}%`
                        : ""}
                    </span>
                  </div>
                  <div className="h-2 rounded bg-slate-100">
                    <div
                      className="h-2 rounded bg-teal"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card data-tour="strategy-breakdown">
        <CardHeader>
          <CardTitle className="text-base">Per-strategy breakdown</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-2">Strategy</th>
                <th className="num px-3 py-2">Views</th>
                <th className="num px-3 py-2">Watchlists</th>
                <th className="num px-3 py-2">IOI</th>
                <th className="num px-3 py-2">Access req.</th>
                <th className="num px-3 py-2">Introduced</th>
              </tr>
            </thead>
            <tbody>
              {breakdown.map((row) => (
                <tr key={row.strategy.id} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-navy">
                    {row.strategy.name}
                  </td>
                  <td className="num px-3 py-2">{row.views}</td>
                  <td className="num px-3 py-2">{row.watchlists}</td>
                  <td className="num px-3 py-2">{row.indications}</td>
                  <td className="num px-3 py-2">{row.accessRequests}</td>
                  <td className="num px-3 py-2">{row.introduced}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}