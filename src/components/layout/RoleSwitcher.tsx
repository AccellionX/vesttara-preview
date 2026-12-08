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

const roles: Role[] = ["allocator", "sponsor", "reviewer"];

export function RoleSwitcher() {
  const { state, setRole } = useDemo();
  const router = useRouter();

  return (
    <div className="flex min-w-[280px] flex-col gap-1" data-tour="role-switcher">
      <Label htmlFor="role-switcher" className="text-xs text-slate-500">
        View as
      </Label>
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
          className="min-w-[280px] [&>span]:whitespace-nowrap"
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
