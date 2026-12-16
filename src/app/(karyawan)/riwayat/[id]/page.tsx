import { notFound } from "next/navigation";
import { AppShell } from "@/components/shared/app-shell";
import { getRequestDetail, RequestDetail } from "@/features/leave-request";

// Sementara: karyawan contoh dari Figma. Diganti user login begitu B-01 jalan.
const SAMPLE_EMPLOYEE = { name: "Rina Anggraini", subtitle: "Marketing team" };

/** Detail pengajuan karyawan (K-07). */
export default async function RequestDetailPage({ params }: PageProps<"/riwayat/[id]">) {
  const { id } = await params;
  const request = await getRequestDetail(id);
  if (!request) notFound();
  return (
    <AppShell
      role="employee"
      user={SAMPLE_EMPLOYEE}
      breadcrumbs={[{ label: "History", href: "/riwayat" }, { label: "Request detail" }]}
    >
      <RequestDetail request={request} />
    </AppShell>
  );
}
