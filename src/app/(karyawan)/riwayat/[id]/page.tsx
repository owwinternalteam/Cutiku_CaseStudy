import { notFound } from "next/navigation";
import { getRequestDetail, RequestDetail } from "@/features/leave-request";
import { EmployeeShell } from "@/app/(karyawan)/employee-shell";

/** Detail pengajuan karyawan (K-07). */
export default async function RequestDetailPage({ params }: PageProps<"/riwayat/[id]">) {
  const { id } = await params;
  const request = await getRequestDetail(id);
  if (!request) notFound();
  return (
    <EmployeeShell
      breadcrumbs={[{ label: "History", href: "/riwayat" }, { label: "Request detail" }]}
    >
      <RequestDetail request={request} />
    </EmployeeShell>
  );
}
