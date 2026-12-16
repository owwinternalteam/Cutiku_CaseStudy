import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const pillVariants = cva(
  "inline-flex shrink-0 items-center rounded-xs px-2 py-1 text-caption whitespace-nowrap text-text-inverse shadow-pill",
  {
    variants: {
      tone: {
        annual: "bg-(image:--gradient-kind-annual)",
        sick: "bg-(image:--gradient-kind-sick)",
        late: "bg-(image:--gradient-kind-late)",
        wfh: "bg-(image:--gradient-kind-wfh)",
        overdue: "bg-(image:--gradient-overdue)",
        approved: "bg-(image:--gradient-status-approved) shadow-none",
        completed: "bg-surface-tag text-text-tag shadow-none",
        cancelled: "bg-surface-tag text-text-tag-muted shadow-none",
        pending: "border-text-secondary text-text-secondary border border-dashed shadow-none",
      },
    },
  },
);

export type PillTone = NonNullable<VariantProps<typeof pillVariants>["tone"]>;

type PillProps = {
  tone: PillTone;
  children: ReactNode;
  className?: string;
};

/** Label kecil berwarna: jenis pengajuan (cuti, sakit, telat, WFH), peringatan menunggu, pengajuan belum disetujui (garis putus-putus), atau status (lewat StatusBadge). */
export function Pill({ tone, children, className }: PillProps) {
  return <span className={cn(pillVariants({ tone }), className)}>{children}</span>;
}
