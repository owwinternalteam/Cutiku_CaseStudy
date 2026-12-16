import { Pill, type PillTone } from "@/components/shared/pill";
import { cn } from "@/lib/utils";

/** Jenis entri di kalender. Alasan dan jenis sakit tidak ditampilkan (cukup "Leave"). */
type CalendarEventKind = "leave" | "late" | "wfh";

export type CalendarEvent = {
  id: string;
  date: Date;
  /** Teks pendek, misalnya "Bagus · Leave" */
  label: string;
  kind: CalendarEventKind;
  /** Belum disetujui: digambar garis putus-putus */
  pending?: boolean;
};

export type CalendarHoliday = {
  date: Date;
  name: string;
  /** Keterangan di bawah nama, misalnya "Deducts 1 day annual leave" */
  note?: string;
};

const KIND_TONE: Record<CalendarEventKind, PillTone> = {
  leave: "annual",
  late: "late",
  wfh: "wfh",
};

const CHIP = "text-caption block w-full truncate rounded-md px-2 py-1";

/** Satu entri karyawan di sel hari. */
export function EventChip({ event }: { event: CalendarEvent }) {
  if (event.pending) {
    return (
      <span className={cn(CHIP, "border-text-secondary text-text-secondary border border-dashed")}>
        {event.label}
      </span>
    );
  }
  return (
    <Pill tone={KIND_TONE[event.kind]} className={CHIP}>
      {event.label}
    </Pill>
  );
}

/** Libur nasional atau cuti bersama di sel hari. */
export function HolidayChip({ name }: { name: string }) {
  return <span className={cn(CHIP, "bg-surface-muted text-text-primary")}>{name}</span>;
}
