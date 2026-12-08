"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, Search } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { getSponsor, strategies } from "@/data";
import { titleCaseLabel } from "@/lib/dates";
import { formatCurrency } from "@/lib/utils";
import type { InvestorStatus, StrategyCategory } from "@/types";

const categories: StrategyCategory[] = [
  "private credit",
  "real estate",
  "infrastructure",
  "private equity",
  "SPV",
];

export default function MarketplacePage() {
  const { state, toggleWatchlist, addEngagement } = useDemo();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [jurisdiction, setJurisdiction] = useState<string>("all");
  const [minimum, setMinimum] = useState<string>("all");
  const [eligibility, setEligibility] = useState<string>("all");

  const jurisdictions = useMemo(
    () => Array.from(new Set(strategies.map((s) => s.jurisdiction))).sort(),
    []
  );

  const filtered = useMemo(() => {
    return strategies.filter((s) => {
      const q = query.trim().toLowerCase();
      const sponsor = getSponsor(s.sponsorId);
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        (sponsor?.name.toLowerCase().includes(q) ?? false);
      const matchesCategory = category === "all" || s.category === category;
      const matchesJurisdiction =
        jurisdiction === "all" || s.jurisdiction === jurisdiction;
      const matchesEligibility =
        eligibility === "all" ||
        s.eligibility === (eligibility as InvestorStatus);
      const matchesMinimum =
        minimum === "all" ||
        (minimum === "250" && s.minimumInvestment <= 250000) ||
        (minimum === "500" && s.minimumInvestment <= 500000) ||
        (minimum === "1000" && s.minimumInvestment <= 1000000);
      return (
        matchesQuery &&
        matchesCategory &&
        matchesJurisdiction &&
        matchesEligibility &&
        matchesMinimum
      );
    });
  }, [query, category, jurisdiction, minimum, eligibility]);

  return (
    <div data-tour="marketplace-page">
      <PageHeader
        title="Marketplace"
        description="Search and filter strategies, open details, and manage your watchlist."
      />

      <Card className="mb-6" data-tour="marketplace-filters">
        <CardContent className="grid gap-4 pt-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-2 md:col-span-2 xl:col-span-4">
            <Label htmlFor="marketplace-search">Search</Label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <Input
                id="marketplace-search"
                className="min-w-0 w-full pl-9"
                placeholder="Search strategies or sponsors"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="filter-category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="filter-category">
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {titleCaseLabel(c)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="filter-jurisdiction">Jurisdiction</Label>
            <Select value={jurisdiction} onValueChange={setJurisdiction}>
              <SelectTrigger id="filter-jurisdiction">
                <SelectValue placeholder="All jurisdictions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All jurisdictions</SelectItem>
                {jurisdictions.map((j) => (
                  <SelectItem key={j} value={j}>
                    {j}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="filter-minimum">Minimum</Label>
            <Select value={minimum} onValueChange={setMinimum}>
              <SelectTrigger id="filter-minimum">
                <SelectValue placeholder="Any minimum" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any minimum</SelectItem>
                <SelectItem value="250">Up to $250k</SelectItem>
                <SelectItem value="500">Up to $500k</SelectItem>
                <SelectItem value="1000">Up to $1M</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="filter-eligibility">Eligibility</Label>
            <Select value={eligibility} onValueChange={setEligibility}>
              <SelectTrigger id="filter-eligibility">
                <SelectValue placeholder="Any eligibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any eligibility</SelectItem>
                <SelectItem value="accredited">Accredited</SelectItem>
                <SelectItem value="qualified purchaser">
                  Qualified Purchaser
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-sm text-slate-600">
            No strategies match these filters. Clear a filter to broaden results.
          </CardContent>
        </Card>
      ) : (
        <div
          className="grid grid-cols-1 gap-4 lg:grid-cols-2 min-[1440px]:grid-cols-3"
          data-tour="marketplace-cards"
        >
          {filtered.map((strategy) => {
            const sponsor = getSponsor(strategy.sponsorId);
            const watched = state.watchlist.includes(strategy.id);
            return (
              <Card key={strategy.id} className="flex flex-col">
                <CardHeader className="space-y-3">
                  <div>
                    <CardTitle className="text-base">{strategy.name}</CardTitle>
                    <p className="mt-1 text-sm text-slate-600">
                      {sponsor?.name ?? "Unknown sponsor"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary">
                      {titleCaseLabel(strategy.category)}
                    </Badge>
                    <Badge variant="outline">{strategy.jurisdiction}</Badge>
                    <Badge variant="outline">
                      {titleCaseLabel(strategy.eligibility)}
                    </Badge>
                    {strategy.affiliatedWithVestted ? (
                      <Badge variant="escalate">Affiliated</Badge>
                    ) : null}
                  </div>
                </CardHeader>
                <CardContent className="mt-auto space-y-4">
                  <p className="text-sm text-slate-600">{strategy.summary}</p>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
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
                      <dd className="num font-medium">
                        {formatCurrency(strategy.minimumInvestment)}
                      </dd>
                    </div>
                  </dl>
                  <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm">
                      <Link
                        href={`/allocator/strategy/${strategy.id}`}
                        onClick={() => addEngagement(strategy.id, "view")}
                      >
                        View detail
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-pressed={watched}
                      onClick={() => toggleWatchlist(strategy.id)}
                    >
                      {watched ? (
                        <BookmarkCheck className="h-4 w-4" aria-hidden />
                      ) : (
                        <Bookmark className="h-4 w-4" aria-hidden />
                      )}
                      {watched ? "Watchlisted" : "Add to watchlist"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
