"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "@/lib/toast";
import { useAdoptParam } from "@/lib/use-adopt-param";
import { DEFAULT_QUEUE_FILTER, filterQueue, type QueueFilter } from "../approval-queue";
import type { ApprovalQueue, ApprovalRequest } from "../types";

export type Decision = "approve" | "reject";

/** Toast setelah keputusan (Figma 09j, 09k, 09h, 09i) */
function decisionMessage(request: ApprovalRequest, decision: Decision): string {
  const name = request.employee.name.split(" ")[0] ?? request.employee.name;
  if (request.kind === "request") {
    return `${name}'s request ${decision === "approve" ? "approved" : "rejected"}.`;
  }
  return decision === "approve"
    ? `Cancellation approved. ${request.days} days restored to ${name}'s balance.`
    : `Cancellation rejected. ${name}'s leave stays approved.`;
}

/**
 * Antrian approval beserta filter, pilihan aktif, dan keputusan setujui/tolak.
 * `requestId` (dari `?request=`, pencarian global) membuka kartu itu dan mengosongkan filter.
 * Sementara disimpan di state lokal. Simpan ke database lewat server action nanti.
 */
export function useApprovalQueue(
  data: ApprovalQueue,
  initialFilter: QueueFilter,
  requestId: string | null,
) {
  const [requests, setRequests] = useState(data.requests);
  const [filter, setFilter] = useState(initialFilter);
  const ctx = { now: data.now, overdueAfterDays: data.overdueAfterDays };
  const visible = filterQueue(requests, filter, ctx);
  const [selectedId, setSelectedId] = useState(requestId);
  useAdoptParam(requestId, (id) => {
    setSelectedId(id);
    setFilter((current) => ({ ...DEFAULT_QUEUE_FILTER, sort: current.sort }));
  });
  const router = useRouter();
  const pathname = usePathname();

  /** Pilih kartu lain dan hapus ?request= supaya kartu itu bisa dibuka lagi dari pencarian global */
  function select(id: string | null) {
    setSelectedId(id);
    if (requestId) router.replace(pathname, { scroll: false });
  }
  // Tanpa pilihan (atau pilihan hilang karena filter), kartu pertama yang dibuka
  const selected = visible.find((r) => r.id === selectedId) ?? visible[0] ?? null;

  function decide(request: ApprovalRequest, decision: Decision) {
    const index = visible.findIndex((r) => r.id === request.id);
    const next = visible[index + 1] ?? visible[index - 1] ?? null;
    setRequests((current) => current.filter((r) => r.id !== request.id));
    select(next?.id ?? null);
    toast.success(decisionMessage(request, decision));
  }

  return {
    requests,
    visible,
    selected,
    filter,
    ctx,
    setFilter,
    select,
    resetFilter: () => setFilter(DEFAULT_QUEUE_FILTER),
    decide,
  };
}
