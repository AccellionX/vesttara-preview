"use client";

import { useRouter } from "next/navigation";
import { useDemo } from "@/context/DemoContext";
import { roleHome, roleSwitcherLabels } from "@/lib/navigation";
import type { Role } from "@/types";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const roles: Role[] = ["allocator", "sponsor", "reviewer"];

export function RoleSwitcher({ compact = false }: { compact?: boolean }) {
  const { state, setRole } = useDemo();
  const router = useRouter();

  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        compact ? "min-w-0" : "min-w-[280px]"
      )}
      data-tour="role-switcher"
    >
      {!compact ? (
        <Label htmlFor="role-switcher" className="text-xs text-slate-500">
          View as
        </Label>
      ) : (
        <span className="sr-only">View as</span>
      )}
      <Select
        value={state.role}
        onValueChange={(value) => {
          const role = value as Role;
          setRole(role);
          router.push(roleHome[role]);
        }}
      >
        <SelectTrigger
          id="role-switcher"
          aria-label="Switch demo role"
          className={cn(
            "[&>span]:whitespace-nowrap",
            compact ? "h-9 min-w-[200px] w-auto" : "min-w-[280px]"
          )}
        >
          <SelectValue placeholder={roleSwitcherLabels[state.role]} />
        </SelectTrigger>
        <SelectContent>
          {roles.map((role) => (
            <SelectItem key={role} value={role}>
              <span className="whitespace-nowrap">{roleSwitcherLabels[role]}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
