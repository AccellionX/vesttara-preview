"use client";

import { Menu, PlayCircle, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RoleSwitcher } from "./RoleSwitcher";
import { ResetDemoButton } from "./ResetDemoButton";
import { useDemo } from "@/context/DemoContext";
import { navForRole, roleHome } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

interface HeaderProps {
  onStartTour?: () => void;
}

function VesttaraMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-navy text-sm font-semibold text-teal",
        className
      )}
      aria-hidden
    >
      V
    </span>
  );
}

export function Header({ onStartTour }: HeaderProps) {
  const { state } = useDemo();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const items = navForRole(state.role);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex rounded-md border border-slate-300 p-2 text-navy lg:hidden"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <Link
            href={roleHome[state.role]}
            className="flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal"
          >
            <VesttaraMark />
            Vesttara Preview
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <RoleSwitcher />
          <ResetDemoButton />
          <Button
            type="button"
            variant="teal"
            size="sm"
            data-tour="guided-demo"
            onClick={onStartTour}
          >
            <PlayCircle className="h-3.5 w-3.5" aria-hidden />
            Guided demo
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button
            type="button"
            variant="teal"
            size="sm"
            onClick={onStartTour}
            aria-label="Start guided demo"
          >
            <PlayCircle className="h-3.5 w-3.5" aria-hidden />
            <span className="sr-only sm:not-sr-only">Guided demo</span>
          </Button>
          <ResetDemoButton />
        </div>
      </div>

      {mobileOpen ? (
        <nav
          className="border-t border-slate-200 bg-slate-50 px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <div className="mb-3">
            <RoleSwitcher />
          </div>
          <ul className="space-y-1">
            {items.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                      active ? "bg-navy text-white" : "text-navy hover:bg-white"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
