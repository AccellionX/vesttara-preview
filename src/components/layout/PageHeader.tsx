"use client";

import { SimulatedBadge } from "@/components/SimulatedBadge";
import { useRegisterPageTitle } from "./PageChromeContext";

interface PageHeaderProps {
  title: string;
  description: string;
  showSimulated?: boolean;
  actions?: React.ReactNode;
}

export function PageHeader({
  title,
  description,
  showSimulated = true,
  actions,
}: PageHeaderProps) {
  useRegisterPageTitle(title);

  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-2">
        {showSimulated ? (
          <div className="flex flex-wrap items-center gap-2">
            <SimulatedBadge />
          </div>
        ) : null}
        <p className="max-w-3xl text-sm text-slate-600">{description}</p>
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>
      ) : null}
    </div>
  );
}
