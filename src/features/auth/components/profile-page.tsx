import { UserRound, Wrench } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Panel } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { Button } from "@/components/ui/button";
import { formatShortDate } from "@/lib/format";
import { signOutAction } from "../actions";
import type { AccountProfile } from "../queries";
import { LanguagePreference } from "./language-preference";

/** Halaman My profile (Figma 08p): identitas, data akun, pilihan bahasa, dan tombol keluar. */
export function ProfilePage({ profile }: { profile: AccountProfile }) {
  const rows = [
    { label: "Full name", value: profile.name },
    { label: "Work email", value: profile.email },
    { label: "Employee ID", value: profile.employeeId },
    { label: "Team", value: profile.team },
    { label: "Join date", value: formatShortDate(profile.joinDate) },
    { label: "Role", value: profile.roleLabel },
  ];

  return (
    <>
      <PageHeader title="My profile" description={profile.summary} />
      <section aria-label="Signed in as" className="flex items-center gap-4">
        <PersonAvatar
          name={profile.name}
          src={profile.avatarSrc}
          className="size-12.5 rounded-full"
        />
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-dialog-title text-text-primary truncate">{profile.name}</p>
          <p className="text-caption text-text-secondary truncate">
            {profile.roleLabel} · {profile.email}
          </p>
        </div>
      </section>
      <div className="grid gap-5 lg:grid-cols-[592fr_440fr] lg:items-start">
        <div className="flex flex-col items-start gap-5">
          <Panel title="Account" icon={UserRound} className="gap-5 self-stretch">
            <dl className="flex flex-col gap-4 px-3 pb-3">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="border-border text-body flex items-center justify-between gap-3 border-b pb-4 last:border-b-0 last:pb-0"
                >
                  <dt className="text-text-secondary">{row.label}</dt>
                  <dd className="text-text-primary min-w-0 truncate text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          {/* Keluar dari sesi contoh (B-01): hapus cookie lalu kembali ke halaman masuk */}
          <form action={signOutAction}>
            <Button type="submit" variant="danger" className="w-full">
              Sign out
            </Button>
          </form>
        </div>
        <Panel title="Preferences" icon={Wrench} className="gap-5">
          <LanguagePreference />
        </Panel>
      </div>
    </>
  );
}
