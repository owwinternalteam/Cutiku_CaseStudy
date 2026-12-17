import { describe, expect, it } from "vitest";
import { addDays, addMonths, addWorkdays, getMonthGrid, isBeforeDay, toDateKey } from "./calendar";

const days = (week: (Date | null)[] | undefined) => week?.map((d) => d?.getDate() ?? null);

describe("calendar", () => {
  it("membuat kunci tanggal dengan nol di depan", () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe("2026-01-05");
  });

  it("menambah hari melewati akhir bulan dan tahun", () => {
    expect(toDateKey(addDays(new Date(2026, 11, 31), 1))).toBe("2027-01-01");
    expect(toDateKey(addDays(new Date(2026, 11, 1), -1))).toBe("2026-11-30");
  });

  it("pindah bulan selalu ke tanggal 1", () => {
    expect(toDateKey(addMonths(new Date(2026, 0, 31), 1))).toBe("2026-02-01");
    expect(toDateKey(addMonths(new Date(2026, 0, 15), -1))).toBe("2025-12-01");
  });

  it("membandingkan hari tanpa melihat jam", () => {
    expect(isBeforeDay(new Date(2026, 11, 3, 23), new Date(2026, 11, 4, 1))).toBe(true);
    expect(isBeforeDay(new Date(2026, 11, 4, 23), new Date(2026, 11, 4, 1))).toBe(false);
  });

  it("grid Desember 2026 mulai Selasa, minggu mulai Senin (sesuai Figma)", () => {
    const grid = getMonthGrid(2026, 11);
    expect(grid).toHaveLength(5);
    expect(days(grid[0])).toEqual([null, 1, 2, 3, 4, 5, 6]);
    expect(days(grid[4])).toEqual([28, 29, 30, 31, null, null, null]);
  });

  it("bulan yang mulai Senin tidak punya sel kosong di depan", () => {
    const grid = getMonthGrid(2027, 1);
    expect(days(grid[0])).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(grid).toHaveLength(4);
  });

  it("hari kerja ke-n melewati akhir pekan dan hari libur", () => {
    const key = (date: Date) => toDateKey(date);
    expect(key(addWorkdays(new Date(2026, 11, 16), 3))).toBe("2026-12-18");
    expect(key(addWorkdays(new Date(2026, 11, 18), 2))).toBe("2026-12-21");
    const holidays = [new Date(2026, 11, 24), new Date(2026, 11, 25)];
    expect(key(addWorkdays(new Date(2026, 11, 23), 2, holidays))).toBe("2026-12-28");
  });
});
