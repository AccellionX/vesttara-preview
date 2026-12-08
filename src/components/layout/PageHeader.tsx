import { SimulatedBadge } from "@/components/SimulatedBadge";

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
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-navy">
            {title}
          </h1>
          {showSimulated ? <SimulatedBadge /> : null}
        </div>
        <p className="max-w-3xl text-sm text-slate-600">{description}</p>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}
