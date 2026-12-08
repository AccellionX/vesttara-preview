import { cn } from "@/lib/utils";

export function FitScoreBar({
  score,
  className,
}: {
  score: number;
  className?: string;
}) {
  const width = Math.max(4, Math.min(100, score));
  return (
    <div
      className={cn("flex min-w-[7.5rem] items-center gap-2", className)}
      title={`Fit score ${score}`}
    >
      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-teal"
          style={{ width: `${width}%` }}
        />
      </div>
      <span className="num text-sm font-semibold text-navy">{score}</span>
      <span className="sr-only">Fit score {score} out of 100</span>
    </div>
  );
}
