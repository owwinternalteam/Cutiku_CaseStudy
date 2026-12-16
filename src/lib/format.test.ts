import { describe, expect, it } from "vitest";
import {
  formatCount,
  formatDateTime,
  formatDays,
  formatLongDate,
  formatPercent,
  formatShortDate,
  formatSigned,
} from "./format";

describe("format", () => {
  const date = new Date(2026, 11, 3);

  it("menulis tanggal panjang dalam bahasa Inggris tanpa koma", () => {
    expect(formatLongDate(date)).toBe("Thursday 3 December 2026");
  });

  it("menulis tanggal dan jam tanpa koma setelah nama hari", () => {
    expect(formatDateTime(new Date(2026, 11, 3, 14, 5))).toBe("Thu 3 Dec 2026, 14:05");
  });

  it("menulis jumlah hari dengan bentuk tunggal dan tanda minus", () => {
    expect(formatDays(1)).toBe("1 day");
    expect(formatDays(3.5)).toBe("3.5 days");
    expect(formatDays(-1)).toBe("−1 day");
    expect(formatSigned(-1)).toBe("−1");
    expect(formatSigned(0.5)).toBe("0.5");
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
});
