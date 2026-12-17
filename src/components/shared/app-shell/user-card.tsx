import Link from "next/link";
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
  /** Menutup menu di HP setelah kartu diklik */
  onNavigate?: () => void;
};

const CARD =
  "ease-smooth collapsed:px-2.5 flex items-center gap-4 overflow-hidden rounded-md px-5 py-4 transition-[padding] duration-300";

/** Kartu pengguna yang sedang login di bawah menu samping. Dengan `href`, membuka halaman profil. */
export function UserCard({ user, onNavigate }: UserCardProps) {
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

  if (!user.href) return <div className={CARD}>{content}</div>;
  return (
    <Link
      href={user.href}
      onClick={onNavigate}
      title="My profile"
      className={cn(
        CARD,
        "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
      )}
    >
      {content}
    </Link>
  );
}
