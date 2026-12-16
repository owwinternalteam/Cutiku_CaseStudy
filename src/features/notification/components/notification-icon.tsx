import { Bell, CircleAlert, Clock, LayoutGrid, XCircle, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NotificationKind } from "../types";

const ICON: Record<NotificationKind, { icon: LucideIcon; tone: string }> = {
  balance_adjusted: { icon: Clock, tone: "bg-(image:--gradient-kind-annual)" },
  cancellation_sent: { icon: CircleAlert, tone: "bg-(image:--gradient-kind-sick)" },
  request_approved: { icon: Bell, tone: "bg-(image:--gradient-kind-late)" },
  request_rejected: { icon: XCircle, tone: "bg-(image:--gradient-kind-sick)" },
  request_submitted: { icon: LayoutGrid, tone: "bg-(image:--gradient-kind-wfh)" },
};

/** Kotak ikon bergradien di kiri notifikasi (Figma 02). */
export function NotificationIcon({ kind }: { kind: NotificationKind }) {
  const { icon: Icon, tone } = ICON[kind];
  return (
    <span
      aria-hidden
      className={cn(
        "text-text-inverse shadow-pill flex size-7 shrink-0 items-center justify-center rounded-sm",
        tone,
      )}
    >
      <Icon className="size-4" strokeWidth={2.25} />
    </span>
  );
}
