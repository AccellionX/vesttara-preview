import { Suspense } from "react";
import { IntelligenceClient } from "./IntelligenceClient";

export default function IntelligencePage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Loading intelligence…
        </div>
      }
    >
      <IntelligenceClient />
    </Suspense>
  );
}
