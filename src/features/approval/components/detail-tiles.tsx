import { CalendarDays, Check, Clock, FileText, type LucideIcon } from "lucide-react";
import {
  GLASS_TILE,
  TONE_TINT,
  ToneIconBox,
  type IconTone,
} from "@/components/shared/tone-icon-box";
import { formatDateRange, formatDayMonth } from "@/lib/format";
import { cn } from "@/lib/utils";
import { REQUEST_TYPE_LABEL } from "@/features/leave-request";
import type { ApprovalRequest } from "../types";

const TIME = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

/** "30 Nov, 16:20" */
function submittedLabel(date: Date): string {
  return `${formatDayMonth(date)}, ${TIME.format(date)}`;
}

/** "2 workdays", "0.5 workday" */
function workdays(days: number): string {
  return `${days} ${days === 1 || days === 0.5 ? "workday" : "workdays"}`;
}

type Tile = { label: string; value: string; icon: LucideIcon; tone: IconTone };

function tilesFor(request: ApprovalRequest): Tile[] {
  const cancellation = request.kind === "cancellation";
  return [
    {
      label: cancellation ? "Original leave" : "Type",
      value: request.typeDetail
        ? `${REQUEST_TYPE_LABEL[request.type]} · ${request.typeDetail}`
        : REQUEST_TYPE_LABEL[request.type],
      icon: FileText,
      tone: "violet",
    },
    {
      label: "Dates",
      value: formatDateRange(request.start, request.end),
      icon: CalendarDays,
      tone: "rose",
    },
    {
      label: cancellation ? "Refund" : "Duration",
      value: cancellation ? `+${workdays(request.days)}` : workdays(request.days),
      icon: Clock,
      tone: "orange",
    },
    {
      label: cancellation ? "Requested" : "Submitted",
      value: submittedLabel(request.submittedAt),
      icon: Check,
      tone: "blue",
    },
  ];
}

/** Empat kotak ringkas di kartu approval: jenis, tanggal, durasi, waktu diajukan (Figma 09, 09d). */
export function DetailTiles({ request }: { request: ApprovalRequest }) {
  return (
    <dl className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      {tilesFor(request).map((tile) => (
        <div
          key={tile.label}
          className={cn(GLASS_TILE, "flex flex-col gap-4", TONE_TINT[tile.tone])}
        >
          <div className="flex items-center gap-2">
            <ToneIconBox icon={tile.icon} tone={tile.tone} />
            <dt className="text-caption text-text-secondary">{tile.label}</dt>
          </div>
          <dd className="text-body-lg text-text-primary">{tile.value}</dd>
        </div>
      ))}
    </dl>
  );
}
