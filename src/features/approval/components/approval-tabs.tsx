"use client";

import { useRouter } from "next/navigation";
import { SegmentedTabs } from "@/components/shared/segmented-tabs";

const HREF = { queue: "/admin/antrian", history: "/admin/antrian/riwayat" } as const;

type ApprovalTab = keyof typeof HREF;

const TABS: { value: ApprovalTab; label: string }[] = [
  { value: "queue", label: "Queue" },
  { value: "history", label: "History" },
];

/** Tab pindah antara antrian dan riwayat approval, di kanan judul halaman. */
export function ApprovalTabs({ current }: { current: ApprovalTab }) {
  const router = useRouter();
  return (
    <SegmentedTabs
      label="Approvals"
      tabs={TABS}
      value={current}
      onChange={(tab) => router.push(HREF[tab])}
    />
  );
}
