import type { DurationUnit } from "@/domain/duration-unit";
import { addDays, addWorkdays, isBeforeDay } from "@/lib/calendar";
import type { RequestDraft, SummaryContext } from "./request-summary";
import type { LeaveRequestInput } from "./schema";
import type { RequestType } from "./types";

/** Tiga kartu "Type" di atas form (Figma 04): cuti, izin telat/pulang cepat, WFH */
export type RequestGroup = "leave" | "permit" | "wfh";

/** Peristiwa cuti khusus dari kebijakan, misalnya "Own marriage" 3 hari */
export type SpecialEvent = { id: string; name: string; days: number };

/** Isian form pengajuan selama diketik. Semua opsional, dicek `leaveRequestSchema` saat kirim. */
export type RequestFormState = {
  group: RequestGroup;
  type?: RequestType;
  specialEventId?: string;
  startDate?: Date;
  endDate?: Date;
  durationUnit: DurationUnit;
  time?: string;
  reason: string;
  attachment: File | null;
};

type TeamAbsence = { memberId: string; start: Date; end: Date };

/** Data dari server untuk form: konteks ringkasan, jadwal tim, dan peristiwa cuti khusus */
export type RequestFormData = {
  context: Omit<SummaryContext, "teamOff">;
  /** Jadwal off rekan tim (tanpa karyawan yang login) */
  teamAbsences: TeamAbsence[];
  teamSize: number;
  /** Nama karyawan yang login, untuk notifikasi ke admin */
  employeeName: string;
  specialEvents: SpecialEvent[];
  /** Hari ini menurut server: tanggal sebelumnya tidak bisa dipilih */
  today: Date;
};

/** Jenis awal tiap kartu. Cuti belum punya jenis sampai karyawan memilih */
const GROUP_DEFAULT_TYPE: Record<RequestGroup, RequestType | undefined> = {
  leave: undefined,
  permit: "late",
  wfh: "wfh",
};

const PERMIT_UNIT: Partial<Record<RequestType, DurationUnit>> = {
  late: "half_day_morning",
  early_leave: "half_day_afternoon",
};

export const isPermitType = (type?: RequestType) => type !== undefined && type in PERMIT_UNIT;

export function findSpecialEvent(events: SpecialEvent[], id?: string) {
  return events.find((event) => event.id === id);
}

/**
 * Tanggal selesai yang diisi otomatis: cuti khusus = jatah hari kerja peristiwa,
 * cuti melahirkan = 3 bulan kalender. `undefined` kalau karyawan mengisi sendiri.
 */
export function getAutoEndDate(
  state: RequestFormState,
  events: SpecialEvent[],
  holidays: Date[],
): Date | undefined {
  const start = state.startDate;
  if (!start) return undefined;
  if (state.type === "maternity") {
    return new Date(start.getFullYear(), start.getMonth() + 3, start.getDate() - 1);
  }
  const event = state.type === "special" ? findSpecialEvent(events, state.specialEventId) : null;
  return event ? addWorkdays(start, event.days, holidays) : undefined;
}

export const hasAutoEndDate = (type?: RequestType) => type === "special" || type === "maternity";

function resolvedEndDate(state: RequestFormState, events: SpecialEvent[], holidays: Date[]) {
  if (isPermitType(state.type)) return state.startDate;
  if (hasAutoEndDate(state.type)) return getAutoEndDate(state, events, holidays);
  return state.endDate;
}

/** Isian form dalam bentuk yang dibaca panel ringkasan (K-04) */
export function toRequestDraft(
  state: RequestFormState,
  events: SpecialEvent[],
  holidays: Date[],
): RequestDraft {
  const event = state.type === "special" ? findSpecialEvent(events, state.specialEventId) : null;
  const endDate = resolvedEndDate(state, events, holidays);
  return {
    ...(state.type ? { type: state.type } : {}),
    ...(event ? { typeDetail: `${event.name} (${event.days} days)` } : {}),
    ...(state.startDate ? { startDate: state.startDate } : {}),
    ...(endDate ? { endDate } : {}),
    durationUnit: state.durationUnit,
    ...(state.time ? { time: state.time } : {}),
    reason: state.reason,
  };
}

/** Isian form untuk `leaveRequestSchema`: tanggal dan satuan izin telat diisi otomatis */
export function toSubmission(
  state: RequestFormState,
  events: SpecialEvent[],
  holidays: Date[],
): Partial<LeaveRequestInput> {
  const permitUnit = state.type ? PERMIT_UNIT[state.type] : undefined;
  const endDate = resolvedEndDate(state, events, holidays);
  return {
    ...(state.type ? { type: state.type } : {}),
    ...(state.type === "special" && state.specialEventId
      ? { specialEventId: state.specialEventId }
      : {}),
    ...(state.startDate ? { startDate: state.startDate } : {}),
    ...(endDate ? { endDate } : {}),
    durationUnit: permitUnit ?? state.durationUnit,
    ...(isPermitType(state.type) && state.time ? { time: state.time } : {}),
    reason: state.reason,
    ...(state.attachment ? { attachmentName: state.attachment.name } : {}),
  };
}

/** Berapa rekan tim yang sudah off di salah satu hari dalam rentang (dihitung per orang) */
export function countTeamOff(absences: TeamAbsence[], start: Date, end: Date): number {
  const overlapping = absences.filter(
    (absence) => !isBeforeDay(absence.end, start) && !isBeforeDay(end, absence.start),
  );
  return new Set(overlapping.map((absence) => absence.memberId)).size;
}

/** Setiap hari ada rekan tim yang off, untuk titik di kalender pilih tanggal */
export function listTeamOffDates(absences: TeamAbsence[]): Date[] {
  const dates: Date[] = [];
  for (const absence of absences) {
    for (let day = absence.start; !isBeforeDay(absence.end, day); day = addDays(day, 1)) {
      dates.push(day);
    }
  }
  return dates;
}

/**
 * Gabungkan perubahan isian. Ganti kartu = mulai ulang jenis dan isian khusus jenis;
 * setengah hari dikembalikan ke hari penuh kalau rentang jadi lebih dari 1 hari.
 */
export function applyPatch(
  state: RequestFormState,
  patch: Partial<RequestFormState>,
): RequestFormState {
  const groupChanged = patch.group !== undefined && patch.group !== state.group;
  const next: RequestFormState = groupChanged
    ? {
        ...state,
        ...patch,
        type: GROUP_DEFAULT_TYPE[patch.group ?? state.group],
        specialEventId: undefined,
        time: undefined,
        durationUnit: "full_day",
        attachment: null,
      }
    : { ...state, ...patch };
  const multiDay =
    next.startDate !== undefined &&
    next.endDate !== undefined &&
    isBeforeDay(next.startDate, next.endDate);
  return multiDay ? { ...next, durationUnit: "full_day" } : next;
}
