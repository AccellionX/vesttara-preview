"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-4 px-4 py-16 text-center">
      <h1 className="text-xl font-semibold text-navy">Something went wrong</h1>
      <p className="text-sm text-slate-600">
        This preview hit an unexpected client error. You can try again or reset
        the demo from the header.
      </p>
      <div className="flex justify-center gap-2">
        <Button type="button" onClick={reset}>
          Try again
        </Button>
      </div>
    </div>
  );
}
