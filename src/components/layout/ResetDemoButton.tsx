"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/context/DemoContext";
import { useRouter } from "next/navigation";
import { roleHome } from "@/lib/navigation";

export function ResetDemoButton() {
  const { resetDemo, setRole } = useDemo();
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      data-tour="reset-demo"
      onClick={() => {
        const confirmed = window.confirm(
          "Reset demo to the starting dataset? Local changes will be cleared."
        );
        if (!confirmed) return;
        resetDemo();
        setRole("allocator");
        router.push(roleHome.allocator);
      }}
    >
      <RotateCcw className="h-3.5 w-3.5" aria-hidden />
      Reset demo
    </Button>
  );
}
