"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDemo } from "@/context/DemoContext";
import { roleHome } from "@/lib/navigation";

export function ResetDemoButton() {
  const { resetDemo, setRole } = useDemo();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        data-tour="reset-demo"
        onClick={() => setOpen(true)}
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden />
        Reset demo
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset demo?</DialogTitle>
            <DialogDescription>
              This restores the starting dataset and clears local changes for
              this browser.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => {
                resetDemo();
                setRole("allocator");
                setOpen(false);
                router.push(roleHome.allocator);
              }}
            >
              Reset demo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
