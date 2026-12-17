"use client";

import { ChevronDown, LogOut, UserRound } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { PersonAvatar } from "../person-avatar";
import { NAV_LABEL } from "./nav-styles";

export type ShellUser = {
  name: string;
  subtitle: string;
  avatarSrc?: string;
  /** Halaman profil. Tanpa ini kartu hanya tampilan (belum ada halaman profil untuk role itu) */
  href?: string;
};

type UserCardProps = {
  user: ShellUser;
  /** Server action keluar (dari `features/auth`). Kalau ada, kartu membuka menu akun */
  signOutAction?: () => Promise<void>;
  /** Menutup menu di HP setelah kartu atau menu profil diklik */
  onNavigate?: () => void;
};

const CARD =
  "ease-smooth collapsed:px-2.5 flex w-full items-center gap-4 overflow-hidden rounded-md px-5 py-4 transition-[padding] duration-300";
const FOCUS = "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none";

function CardContent({ user, chevron }: { user: ShellUser; chevron: boolean }) {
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
      {chevron ? (
        <ChevronDown
          className={cn("text-icon-primary size-4 shrink-0", NAV_LABEL)}
          strokeWidth={2.25}
          aria-hidden
        />
      ) : null}
    </>
  );
}

/**
 * Kartu pengguna yang sedang login di bawah menu samping. Dengan `signOutAction`, membuka
 * menu akun (profil kalau ada `href`, lalu Log out). Tanpa itu, `href` langsung ke profil.
 */
export function UserCard({ user, signOutAction, onNavigate }: UserCardProps) {
  if (!signOutAction) {
    if (!user.href) {
      return (
        <div className={CARD}>
          <CardContent user={user} chevron={false} />
        </div>
      );
    }
    return (
      <Link href={user.href} onClick={onNavigate} title="My profile" className={cn(CARD, FOCUS)}>
        <CardContent user={user} chevron={false} />
      </Link>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        className={cn(CARD, FOCUS, "hover:bg-surface-muted transition-[padding,background-color]")}
      >
        <CardContent user={user} chevron />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start">
        {user.href ? (
          <DropdownMenuItem asChild>
            <Link href={user.href} onClick={onNavigate}>
              <UserRound aria-hidden />
              My profile
            </Link>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem onSelect={() => void signOutAction()}>
          <LogOut aria-hidden />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
