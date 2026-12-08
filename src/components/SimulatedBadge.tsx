import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SimulatedBadge({ className }: { className?: string }) {
  return (
    <Badge variant="simulated" className={cn("uppercase tracking-wide", className)}>
      Simulated
    </Badge>
  );
}
