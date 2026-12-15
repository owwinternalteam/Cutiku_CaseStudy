import { ChevronDown } from "lucide-react";
import { PersonAvatar } from "../person-avatar";

export type ShellUser = { name: string; subtitle: string; avatarSrc?: string };

/** Kartu pengguna yang sedang login di bawah menu samping. */
export function UserCard({ user }: { user: ShellUser }) {
  return (
    <div className="collapsed:justify-center collapsed:px-0 flex items-center gap-4 rounded-md px-5 py-4">
      <PersonAvatar
        name={user.name}
        size="lg"
        {...(user.avatarSrc ? { src: user.avatarSrc } : {})}
      />
      <div className="collapsed:hidden flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-body text-text-primary truncate">{user.name}</p>
        <p className="text-caption text-text-secondary truncate">{user.subtitle}</p>
      </div>
      <ChevronDown
        className="text-icon-primary collapsed:hidden size-4"
        strokeWidth={2.25}
        aria-hidden
      />
    </div>
  );
}
