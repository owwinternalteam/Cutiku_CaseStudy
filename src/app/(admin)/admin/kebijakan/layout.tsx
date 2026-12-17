import { getLeavePolicy, PolicyDraftProvider } from "@/features/policy";

/**
 * Leave policy dan Balance preview berbagi draf kebijakan yang sama, jadi perubahan dan status aktif
 * tetap terbawa saat bolak-balik antar kedua halaman.
 */
export default async function LeavePolicyLayout({ children }: LayoutProps<"/admin/kebijakan">) {
  const data = await getLeavePolicy();
  return <PolicyDraftProvider initial={data}>{children}</PolicyDraftProvider>;
}
