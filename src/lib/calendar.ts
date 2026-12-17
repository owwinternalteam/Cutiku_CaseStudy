/** Util tanggal untuk kalender (tanpa jam, zona waktu lokal). Minggu mulai Senin, sesuai Figma. */

/** "2026-12-03": kunci stabil untuk membandingkan hari */
export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

/** true kalau `a` jatuh di hari sebelum `b` (jam diabaikan) */
export function isBeforeDay(a: Date, b: Date): boolean {
  return toDateKey(a) < toDateKey(b);
}

/**
 * Grid satu bulan per minggu (Senin–Minggu). Sel di luar bulan berisi `null`.
 * Contoh Desember 2026: minggu pertama [null, 1, 2, 3, 4, 5, 6].
 */
export function getMonthGrid(year: number, month: number): (Date | null)[][] {
  const leading = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = Array.from({ length: leading }, () => null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** Jumlah hari kerja dari `start` sampai `end` (termasuk): tanpa Sabtu, Minggu, dan hari libur */
export function countWorkdays(start: Date, end: Date, holidays: Date[] = []): number {
  const off = new Set(holidays.map(toDateKey));
  let count = 0;
  for (let day = start; !isBeforeDay(end, day); day = addDays(day, 1)) {
    const weekend = day.getDay() === 0 || day.getDay() === 6;
    if (!weekend && !off.has(toDateKey(day))) count += 1;
  }
  return count;
}

/**
 * Hari kerja ke-`count` mulai dari `start` (start ikut dihitung kalau hari kerja).
 * Contoh: Rabu 16 Des 2026, 3 hari kerja → Jumat 18 Des.
 */
export function addWorkdays(start: Date, count: number, holidays: Date[] = []): Date {
  const off = new Set(holidays.map(toDateKey));
  let day = start;
  let counted = 0;
  for (;;) {
    const weekend = day.getDay() === 0 || day.getDay() === 6;
    if (!weekend && !off.has(toDateKey(day))) counted += 1;
    if (counted >= count) return day;
    day = addDays(day, 1);
  }
}
