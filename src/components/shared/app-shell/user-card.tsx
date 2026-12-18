"use client";

import { ChevronDown, LogOut, UserRound } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";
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
  /** Halaman profil. Tanpa ini pilihan "Profile" tidak tampil (belum ada halaman profil role itu) */
  href?: string;
  /** Server action keluar (dari `features/auth`). Tanpa ini pilihan "Sign out" tidak tampil */
  signOut?: () => Promise<void>;
};

type UserCardProps = {
  user: ShellUser;
  /** Menutup menu di HP setelah "Profile" dipilih */
  onNavigate?: () => void;
};

// shrink-0: menu samping berupa kolom flex. Tanpa ini, di layar pendek kartu ikut menyusut
// dan overflow-hidden memotong foto atas-bawah
const CARD =
  "ease-smooth collapsed:px-2.5 flex w-full shrink-0 items-center gap-4 overflow-hidden rounded-md px-5 py-4 text-left transition-[padding] duration-300";

/**
 * Kartu pengguna yang sedang login di bawah menu samping. Diklik membuka menu
 * "Profile" dan "Sign out" (merah). Tanpa `href` dan `signOut`, kartu hanya tampilan.
 */
export function UserCard({ user, onNavigate }: UserCardProps) {
  const [signingOut, startSignOut] = useTransition();
  const content = (
    <>
      <PersonAvatar
        name={user.name}
        size="lg"
        {...(user.avatarSrc ? { src: user.avatarSrc } : {})}
      />
      <div className={cn("flex min-w-0 flex-1 flex-col gap-1", NAV_LABEL)}>
        <p className="text-body text-text-primary truncate">{user.name}</p>
        <p className="text-caption text-text-secondary truncate">{user.subtitle}</p>
      </div>
    </>
  );

  const { href, signOut } = user;
  if (!href && !signOut) return <div className={CARD}>{content}</div>;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        className={cn(
          CARD,
          "group focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
        )}
      >
        {content}
        {/* Tanda kartu bisa dibuka. Berputar saat menu terbuka, memudar di mode ikon */}
        <span className={cn("flex shrink-0", NAV_LABEL)}>
          <ChevronDown
            className="text-icon-secondary size-5 transition-transform duration-200 group-data-[state=open]:rotate-180"
            strokeWidth={2.25}
            aria-hidden
          />
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="start"
        className="shadow-menu flex w-(--radix-dropdown-menu-trigger-width) min-w-48 flex-col gap-1 rounded-md border-0 p-2"
      >
        {href ? (
          <DropdownMenuItem asChild>
            <Link href={href} onClick={onNavigate}>
              <UserRound aria-hidden />
              Profile
            </Link>
          </DropdownMenuItem>
        ) : null}
        {signOut ? (
          <DropdownMenuItem
            disabled={signingOut}
            onSelect={() => startSignOut(() => signOut())}
            className="text-destructive focus:bg-surface-danger-tint [&_svg]:text-destructive"
          >
            <LogOut aria-hidden />
            {signingOut ? "Signing out…" : "Sign out"}
          </DropdownMenuItem>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
