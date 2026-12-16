import type { ReactNode } from "react";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { cn } from "@/lib/utils";
import type { ApprovalRequest } from "../types";

type RequestListProps<T extends ApprovalRequest> = {
  requests: T[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  /** Label di kanan nama: lama menunggu, "Cancellation", atau keputusan */
  badge: (request: T) => ReactNode;
  /** Baris kecil di bawah: jenis, tanggal, durasi (dan kapan diputuskan) */
  summary: (request: T) => string;
};

/** Kartu-kartu pengajuan di kiri. Kartu yang dibuka bergaris gelap (Figma 09, 14). */
export function RequestList<T extends ApprovalRequest>({
  requests,
  selectedId,
  onSelect,
  badge,
  summary,
}: RequestListProps<T>) {
  return (
    <ul aria-label="Requests" className="rounded-board bg-card flex flex-col gap-2 p-3">
      {requests.map((request) => {
        const selected = request.id === selectedId;
        return (
          <li key={request.id}>
            <button
              type="button"
              aria-current={selected || undefined}
              onClick={() => onSelect(request.id)}
              className={cn(
                "focus-visible:ring-ring flex w-full flex-col gap-3 rounded-md border p-3.5 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none",
                selected ? "border-text-primary" : "border-border hover:bg-surface-muted",
              )}
            >
              <span className="flex items-center gap-3">
                <PersonAvatar name={request.employee.name} className="size-8 rounded-full" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-body text-text-primary truncate">
                    {request.employee.name}
                  </span>
                  <span className="text-caption text-text-secondary">{request.employee.team}</span>
                </span>
                {badge(request)}
              </span>
              <span className="text-caption text-text-primary">{summary(request)}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
