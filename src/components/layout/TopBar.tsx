"use client";

import { Menu, PlayCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RoleSwitcher } from "./RoleSwitcher";
import { ResetDemoButton } from "./ResetDemoButton";
import { usePageChrome } from "./PageChromeContext";

interface TopBarProps {
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onStartTour?: () => void;
}

export function TopBar({
  mobileOpen,
  onToggleMobile,
  onStartTour,
}: TopBarProps) {
  const { title } = usePageChrome();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-3 px-4 py-3 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            className="inline-flex shrink-0 rounded-md border border-slate-300 p-2 text-navy lg:hidden"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            onClick={onToggleMobile}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <h1 className="truncate text-lg font-semibold tracking-tight text-navy sm:text-xl">
            {title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden md:block">
            <RoleSwitcher compact />
          </div>
          <ResetDemoButton />
          <Button
            type="button"
            variant="teal"
            size="sm"
            data-tour="guided-demo"
            onClick={onStartTour}
          >
            <PlayCircle className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">Guided demo</span>
            <span className="sr-only sm:hidden">Guided demo</span>
          </Button>
        </div>
      </div>
      <div className="border-t border-slate-100 px-4 py-2 md:hidden">
        <RoleSwitcher compact />
      </div>
    </header>
  );
}
