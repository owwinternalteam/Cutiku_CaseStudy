/** Satuan durasi pengajuan (CONTEXT.md: Satuan durasi). */
export type DurationUnit = "full_day" | "half_day_morning" | "half_day_afternoon";

/** Setengah hari hanya untuk pengajuan 1 hari (Figma 04: "Half day is only available for 1-day requests.") */
export function isHalfDayAllowed(dayCount: number): boolean {
  return dayCount === 1;
}
