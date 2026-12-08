"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemo } from "@/context/DemoContext";
import { navForRole } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const { state } = useDemo();
  const pathname = usePathname();
  const items = navForRole(state.role);

  return (
    <aside
      className="hidden w-60 shrink-0 border-r border-slate-200 bg-slate-50 lg:block"
      aria-label="Role navigation"
    >
      <nav className="sticky top-0 space-y-1 p-4">
        <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Navigation
        </p>
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              data-tour={item.tourId}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-navy text-white"
                  : "text-slate-700 hover:bg-white hover:text-navy"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
