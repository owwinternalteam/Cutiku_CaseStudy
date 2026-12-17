import { io } from "next/cache";
import { PageHeader } from "@/components/shared/page-header";
import { getRequestFormData, RequestForm } from "@/features/leave-request";
import { EmployeeShell } from "@/app/(karyawan)/employee-shell";

/** Form pengajuan cuti, izin telat/pulang cepat, dan WFH (K-03). */
export default async function NewRequestPage() {
  // Tanggal hari ini dibaca per request: tanggal yang sudah lewat tidak bisa dipilih
  await io();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const data = await getRequestFormData(today);
  return (
    <EmployeeShell
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request leave or permit" }]}
    >
      <PageHeader
        title="Request leave or permit"
        description="Choose a type first, the fields will adapt."
      />
      <RequestForm data={data} />
    </EmployeeShell>
  );
}
