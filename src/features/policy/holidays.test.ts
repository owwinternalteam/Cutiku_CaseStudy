import { describe, expect, it } from "vitest";
import {
  balancesUpdatedLabel,
  countHolidays,
  filterHolidaysByName,
  hasHolidayOn,
  holidaysInYear,
  isWeekend,
  summarizeHolidays,
} from "./holidays";
import { SAMPLE_HOLIDAYS } from "./sample-holidays";
import type { Holiday } from "./types";

const NEW_YEARS_EVE: Holiday = {
  id: "nye",
  date: new Date(2026, 11, 31),
  name: "New Year's Eve",
  kind: "collective_leave",
  deductsAnnual: true,
};

describe("hari libur", () => {
  it("menghitung jumlah per tab sesuai Figma 12", () => {
    expect(countHolidays(holidaysInYear(SAMPLE_HOLIDAYS, 2026))).toEqual({
      all: 25,
      public_holiday: 17,
      collective_leave: 8,
    });
  });

  it("mengurutkan per tanggal dan memisahkan per tahun", () => {
    const list = holidaysInYear([NEW_YEARS_EVE, ...SAMPLE_HOLIDAYS], 2026);
    expect(list[0]?.name).toBe("New Year's Day");
    expect(list.at(-1)?.name).toBe("New Year's Eve");
    expect(holidaysInYear(SAMPLE_HOLIDAYS, 2027)).toEqual([]);
  });

  it("meringkas tanggal yang memotong saldo untuk dialog aktivasi", () => {
    expect(summarizeHolidays(SAMPLE_HOLIDAYS, 2026)).toEqual({
      year: 2026,
      dates: 25,
      deductingDates: 1,
    });
    expect(summarizeHolidays([...SAMPLE_HOLIDAYS, NEW_YEARS_EVE], 2026).deductingDates).toBe(2);
  });

  it("mengenali akhir pekan dan tanggal yang sudah ada", () => {
    expect(isWeekend(new Date(2026, 2, 21))).toBe(true);
    expect(isWeekend(new Date(2026, 2, 23))).toBe(false);
    expect(hasHolidayOn(SAMPLE_HOLIDAYS, new Date(2026, 11, 25, 15, 30))).toBe(true);
    expect(hasHolidayOn(SAMPLE_HOLIDAYS, NEW_YEARS_EVE.date)).toBe(false);
  });

  it("mencari nama tanggal tanpa peduli huruf besar, kosong = semua", () => {
    const list = [NEW_YEARS_EVE, ...SAMPLE_HOLIDAYS];
    expect(filterHolidaysByName(list, "  EVE ").map((h) => h.id)).toContain("nye");
    expect(filterHolidaysByName(list, "zzz")).toEqual([]);
    expect(filterHolidaysByName(list, "")).toHaveLength(list.length);
  });

  it("menulis perubahan saldo dengan tanda", () => {
    expect(balancesUpdatedLabel(42, -1)).toBe("42 balances updated (−1 day).");
    expect(balancesUpdatedLabel(42, 1)).toBe("42 balances updated (+1 day).");
  });
});
