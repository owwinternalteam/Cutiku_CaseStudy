"use client";

import { ChevronDown, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { PersonAvatar } from "../person-avatar";
import { NAV_LABEL } from "./nav-styles";

export type ShellUser = { name: string; subtitle: string; avatarSrc?: string };

type UserCardProps = {
  user: ShellUser;
  /** Server action keluar (dari `features/auth`). Kalau ada, kartu membuka menu "Log out" */
  signOutAction?: () => Promise<void>;
};

function CardContent({ user }: { user: ShellUser }) {
  return (
    <>
      <PersonAvatar
        name={user.name}
        size="lg"
        {...(user.avatarSrc ? { src: user.avatarSrc } : {})}
      />
      <div className={cn("flex min-w-0 flex-1 flex-col gap-1 text-left", NAV_LABEL)}>
        <p className="text-body text-text-primary truncate">{user.name}</p>
        <p className="text-caption text-text-secondary truncate">{user.subtitle}</p>
      </div>
      <ChevronDown
        className={cn("text-icon-primary size-4 shrink-0", NAV_LABEL)}
        strokeWidth={2.25}
        aria-hidden
      />
    </>
  );
}

const CARD =
  "ease-smooth collapsed:px-2.5 flex w-full items-center gap-4 overflow-hidden rounded-md px-5 py-4 transition-[padding] duration-300";

/** Kartu pengguna yang sedang login di bawah menu samping, dengan menu keluar. */
export function UserCard({ user, signOutAction }: UserCardProps) {
  if (!signOutAction) {
    return (
      <div className={CARD}>
        <CardContent user={user} />
      </div>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        className={cn(
          CARD,
          "hover:bg-surface-muted focus-visible:ring-ring transition-[padding,background-color] focus-visible:ring-2 focus-visible:outline-none",
        )}
      >
        <CardContent user={user} />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start">
        <DropdownMenuItem onSelect={() => void signOutAction()}>
          <LogOut aria-hidden />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
