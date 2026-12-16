import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DetailRow = { label: string; value: ReactNode; valueClassName?: string };

/** Daftar label–nilai bergaris pemisah (kartu detail dan dampak saldo, Figma 06). */
export function DetailRows({ rows }: { rows: DetailRow[] }) {
  return (
    <dl className="flex flex-col">
      {rows.map((row) => (
        <div
          key={row.label}
          className="border-border text-body flex items-center justify-between gap-4 border-b px-2 py-3.5 last:border-b-0"
        >
          <dt className="text-text-secondary shrink-0">{row.label}</dt>
          <dd className={cn("text-text-primary text-right font-medium", row.valueClassName)}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
