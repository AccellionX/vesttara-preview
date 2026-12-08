"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useDemo } from "@/context/DemoContext";
import { roleFromPathname } from "@/lib/roleFromPath";

/** Keep demo role aligned with route prefix on every navigation. */
export function RoleSync() {
  const pathname = usePathname();
  const { state, setRole } = useDemo();

  useEffect(() => {
    const fromRoute = roleFromPathname(pathname);
    if (fromRoute && fromRoute !== state.role) {
      setRole(fromRoute);
    }
  }, [pathname, setRole, state.role]);

  return null;
}
