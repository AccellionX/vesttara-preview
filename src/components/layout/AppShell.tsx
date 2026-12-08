"use client";

import { useRouter } from "next/navigation";
import { DemoProvider, useDemo } from "@/context/DemoContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ToastProvider } from "@/components/ui/toast";
import { startGuidedTour } from "@/lib/tour";
import { Banner } from "./Banner";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { RoleSync } from "./RoleSync";
import { Sidebar } from "./Sidebar";

function ShellInner({ children }: { children: React.ReactNode }) {
  const demo = useDemo();
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <RoleSync />
      <Banner />
      <Header
        onStartTour={() => {
          void startGuidedTour({ router, demo });
        }}
      />
      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <Sidebar />
        <main className="flex-1 px-4 py-6 sm:px-6">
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
        </main>
      </div>
      <Footer />
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <TooltipProvider delayDuration={200}>
        <ToastProvider>
          <ShellInner>{children}</ShellInner>
        </ToastProvider>
      </TooltipProvider>
    </DemoProvider>
  );
}
