"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useDemo } from "@/context/DemoContext";
import { roleFromPathname } from "@/lib/roleFromPath";

/**
 * Keep demo role aligned with route prefix on every navigation.
 * Shared pages (/workbench, /about) leave the current role unchanged.
 * Waits for hydration so localStorage restore cannot overwrite the route role.
 */
export function RoleSync() {
  const pathname = usePathname();
  const { state, setRole, hydrated } = useDemo();

  useEffect(() => {
    if (!hydrated) return;
    const fromRoute = roleFromPathname(pathname);
    if (fromRoute && fromRoute !== state.role) {
      setRole(fromRoute);
    }
  }, [pathname, setRole, state.role, hydrated]);

  return null;
}
