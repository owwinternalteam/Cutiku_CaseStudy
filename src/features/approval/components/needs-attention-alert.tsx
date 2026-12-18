import { CircleAlert } from "lucide-react";
import Link from "next/link";
import { overdueMessage } from "../approval-queue";

type NeedsAttentionAlertProps = {
  overdueCount: number;
  overdueAfterWorkdays: number;
  href: string;
};

/** Banner gelap: ada pengajuan yang menunggu terlalu lama. Tidak tampil kalau nol. */
export function NeedsAttentionAlert({
  overdueCount,
  overdueAfterWorkdays,
  href,
}: NeedsAttentionAlertProps) {
  if (overdueCount === 0) return null;
  return (
    <div
      role="status"
      className="rounded-banner shadow-raised flex flex-col gap-4 bg-(image:--gradient-banner) p-4 sm:flex-row sm:items-center sm:pl-5"
    >
      <div className="flex flex-1 items-center gap-4">
        <span className="rounded-control text-text-inverse shadow-pill flex size-9 shrink-0 items-center justify-center bg-(image:--gradient-overdue)">
          <CircleAlert className="size-4" strokeWidth={2.5} aria-hidden />
        </span>
        <p className="text-body-lg text-text-inverse font-medium">
          {overdueMessage(overdueCount, overdueAfterWorkdays)}{" "}
          {overdueCount === 1
            ? "The employee is waiting for an answer."
            : "Employees are waiting for an answer."}
        </p>
      </div>
      <Link
        href={href}
        className="rounded-control bg-surface-default text-body text-text-primary self-start px-4 py-3 font-medium sm:self-auto"
      >
        Process now
      </Link>
    </div>
  );
}
