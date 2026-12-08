"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemo } from "@/context/DemoContext";
import { navForRole, roleHome, rolePersonaLabels } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function VesttaraMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-teal/20 text-sm font-semibold text-teal",
        className
      )}
      aria-hidden
    >
      V
    </span>
  );
}

interface SidebarProps {
  mobileOpen?: boolean;
  onNavigate?: () => void;
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const { state } = useDemo();
  const pathname = usePathname();
  const items = navForRole(state.role);

  return (
    <div className="flex h-full flex-col">
      <Link
        href={roleHome[state.role]}
        onClick={onNavigate}
        className="flex items-center gap-2.5 border-b border-white/10 px-4 py-4 text-sm font-semibold text-white hover:text-teal"
      >
        <VesttaraMark />
        Vesttara Preview
      </Link>

      <nav
        className="flex-1 space-y-1 overflow-y-auto p-3"
        aria-label="Role navigation"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              data-tour={item.tourId}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-teal text-white"
                  : "text-slate-200 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/10 p-3">
        <div className="rounded-md border border-white/10 bg-white/5 px-3 py-2.5">
          <p className="text-xs font-medium text-white">
            {rolePersonaLabels[state.role]}
          </p>
          <p className="mt-1.5 text-[11px] leading-snug text-slate-400">
            Preview prepared by AccellionX for Vestted Wealth Advisors
          </p>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen = false, onNavigate }: SidebarProps) {
  return (
    <>
      <aside
        className="sticky top-0 hidden h-[calc(100dvh-2.75rem)] w-64 shrink-0 self-start overflow-y-auto bg-navy lg:block"
        aria-label="Primary"
      >
        <SidebarBody />
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy/50"
            aria-label="Close navigation"
            onClick={onNavigate}
          />
          <aside
            className="absolute left-0 top-0 h-full w-64 bg-navy shadow-xl"
            aria-label="Primary mobile"
          >
            <SidebarBody onNavigate={onNavigate} />
          </aside>
        </div>
      ) : null}
    </>
  );
}
