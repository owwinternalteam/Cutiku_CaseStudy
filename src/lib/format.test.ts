import { describe, expect, it } from "vitest";
import {
  formatCount,
  formatLongDate,
  formatMonthYear,
  formatPercent,
  formatShortDate,
} from "./format";

describe("format", () => {
  const date = new Date(2026, 11, 3);

  it("menulis tanggal panjang dalam bahasa Inggris tanpa koma", () => {
    expect(formatLongDate(date)).toBe("Thursday 3 December 2026");
  });

  it("menulis tanggal pendek tanpa titik", () => {
    expect(formatShortDate(date)).toBe("3 Dec 2026");
  });

  it("menghitung persen dan aman untuk total nol", () => {
    expect(formatPercent(6, 42)).toBe("14%");
    expect(formatPercent(1, 0)).toBe("0%");
  });

  it("menambah nol di depan angka satuan", () => {
    expect(formatCount(6)).toBe("06");
    expect(formatCount(12)).toBe("12");
  });

  it("menulis bulan dan tahun untuk judul kalender", () => {
    expect(formatMonthYear(date)).toBe("December 2026");
  });
});
