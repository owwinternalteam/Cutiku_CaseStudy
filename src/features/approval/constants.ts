import type { AbsenceKind } from "./types";

export const ABSENCE_KIND_LABEL: Record<AbsenceKind, string> = {
  annual: "Cuti tahunan",
  sick: "Cuti sakit",
  late: "Izin telat",
  wfh: "WFH",
};
