"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DemoProvider, useDemo } from "@/context/DemoContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ToastProvider, useToast } from "@/components/ui/toast";
import { startGuidedTour } from "@/lib/tour";
import { Banner } from "./Banner";
import { PageChromeProvider } from "./PageChromeContext";
import { RoleSync } from "./RoleSync";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

function ShellInner({ children }: { children: React.ReactNode }) {
  const demo = useDemo();
  const router = useRouter();
  const { toast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-100">
      <RoleSync />
      <Banner />
      <div className="flex min-h-0 w-full flex-1">
        <Sidebar
          mobileOpen={mobileOpen}
          onNavigate={() => setMobileOpen(false)}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar
            mobileOpen={mobileOpen}
            onToggleMobile={() => setMobileOpen((v) => !v)}
            onStartTour={() => {
              setMobileOpen(false);
              void startGuidedTour({ router, demo, toast });
            }}
          />
          <main className="w-full flex-1 p-8">
            <div className="w-full max-w-[1600px]">
              {!demo.hydrated ? (
                <div
                  className="rounded-lg border border-slate-200 bg-white p-8 text-sm text-slate-600"
                  role="status"
                  aria-live="polite"
                >
                  Loading demo state…
                </div>
              ) : (
                children
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <TooltipProvider delayDuration={200}>
        <ToastProvider>
          <PageChromeProvider>
            <ShellInner>{children}</ShellInner>
          </PageChromeProvider>
        </ToastProvider>
      </TooltipProvider>
    </DemoProvider>
  );
}
