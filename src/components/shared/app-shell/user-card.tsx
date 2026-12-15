import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { PersonAvatar } from "../person-avatar";
import { NAV_LABEL } from "./nav-styles";

export type ShellUser = { name: string; subtitle: string; avatarSrc?: string };

/** Kartu pengguna yang sedang login di bawah menu samping. */
export function UserCard({ user }: { user: ShellUser }) {
  return (
    <div className="ease-smooth collapsed:px-2.5 flex items-center gap-4 overflow-hidden rounded-md px-5 py-4 transition-[padding] duration-300">
      <PersonAvatar
        name={user.name}
        size="lg"
        {...(user.avatarSrc ? { src: user.avatarSrc } : {})}
      />
      <div className={cn("flex min-w-0 flex-1 flex-col gap-1", NAV_LABEL)}>
        <p className="text-body text-text-primary truncate">{user.name}</p>
        <p className="text-caption text-text-secondary truncate">{user.subtitle}</p>
      </div>
      <ChevronDown
        className={cn("text-icon-primary size-4 shrink-0", NAV_LABEL)}
        strokeWidth={2.25}
        aria-hidden
      />
    </div>
  );
}
