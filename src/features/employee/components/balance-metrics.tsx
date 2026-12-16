import { CalendarDays, Check, Clock, Wallet, type LucideIcon } from "lucide-react";
import {
  GLASS_TILE,
  TONE_TINT,
  ToneIconBox,
  type IconTone,
} from "@/components/shared/tone-icon-box";
import { formatDays } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { EmployeeBalance } from "../types";

const METRICS: { key: keyof EmployeeBalance; label: string; icon: LucideIcon; tone: IconTone }[] = [
  { key: "available", label: "Available", icon: Check, tone: "violet" },
  { key: "held", label: "Pending", icon: Clock, tone: "rose" },
  { key: "used", label: "Used", icon: CalendarDays, tone: "orange" },
  { key: "collective", label: "Collective", icon: Wallet, tone: "blue" },
];

/** Empat kartu saldo di drawer karyawan: tersedia, ditahan, terpakai, cuti bersama (Figma 13b). */
export function BalanceMetrics({ balance }: { balance: EmployeeBalance }) {
  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {METRICS.map(({ key, label, icon, tone }) => (
        <div key={key} className={cn(GLASS_TILE, "flex flex-col gap-3", TONE_TINT[tone])}>
          <ToneIconBox icon={icon} tone={tone} />
          <div className="flex flex-col-reverse gap-0.5">
            <dt className="text-caption text-text-secondary">{label}</dt>
            <dd className="text-heading text-text-primary">{formatDays(balance[key])}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
