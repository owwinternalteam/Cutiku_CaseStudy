import type { AbsenceKind } from "./types";

export const ABSENCE_KIND_LABEL: Record<AbsenceKind, string> = {
  annual: "Annual leave",
  sick: "Sick leave",
  late: "Late arrival",
  wfh: "WFH",
};
