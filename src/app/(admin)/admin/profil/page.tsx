import { AdminShell } from "@/app/(admin)/admin-shell";
import { getAdminProfile, ProfilePage } from "@/features/auth";

/** Profil admin yang login (Figma 08p). Dibuka dari kartu user di bawah menu samping. */
export default async function AdminProfileRoute() {
  const profile = await getAdminProfile();
  return (
    <AdminShell breadcrumbs={[{ label: "My profile" }]}>
      <ProfilePage profile={profile} />
    </AdminShell>
  );
}
