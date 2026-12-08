import type { Role } from "@/types";

export function roleFromPathname(pathname: string): Role | null {
  if (pathname.startsWith("/allocator")) return "allocator";
  if (pathname.startsWith("/sponsor")) return "sponsor";
  if (pathname.startsWith("/reviewer")) return "reviewer";
  return null;
}
