import { Wallet } from "lucide-react";
import { Panel } from "@/components/shared/panel";
import { formatDays, formatSignedDays } from "@/lib/format";
import type { BalanceImpactRow } from "../types";
import { DetailRows } from "./detail-rows";

const VALUE_CLASS: Record<BalanceImpactRow["kind"], string> = {
  balance: "font-normal",
  held: "text-chart-late",
  deducted: "text-destructive",
  returned: "text-surface-success-strong",
  total: "font-semibold",
};

/** Kartu "Balance impact". Angka dari database; tidak tampil untuk jenis yang tidak memotong saldo. */
export function BalanceImpactPanel({ rows }: { rows: BalanceImpactRow[] }) {
  if (rows.length === 0) return null;
  return (
    <Panel title="Balance impact" icon={Wallet}>
      <DetailRows
        rows={rows.map((row) => ({
          label: row.label,
          value:
            row.kind === "balance" || row.kind === "total"
              ? formatDays(row.days)
              : formatSignedDays(row.days),
          valueClassName: VALUE_CLASS[row.kind],
        }))}
      />
    </Panel>
  );
}
