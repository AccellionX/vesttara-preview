"use client";

import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { GateResult } from "@/types";
import { cn } from "@/lib/utils";

const variantMap = {
  pass: "pass",
  escalate: "escalate",
  block: "block",
} as const;

export function GateChips({
  results,
  className,
}: {
  results: GateResult[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)} data-tour="gate-chips">
      {results.map((result) => (
        <Tooltip key={result.gate}>
          <TooltipTrigger asChild>
            <button
              type="button"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-md"
              aria-label={`${result.gate} gate: ${result.result}. ${result.reason}`}
            >
              <Badge variant={variantMap[result.result]} className="capitalize">
                {result.gate}: {result.result}
              </Badge>
            </button>
          </TooltipTrigger>
          <TooltipContent side="top">{result.reason}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
