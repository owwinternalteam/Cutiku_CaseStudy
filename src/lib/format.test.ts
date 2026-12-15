import { describe, expect, it } from "vitest";
import {
  formatCount,
  formatFileSize,
  formatLongDate,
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

  it("menulis ukuran file dalam KB atau MB", () => {
    expect(formatFileSize(8.2 * 1024 * 1024)).toBe("8.2 MB");
    expect(formatFileSize(5 * 1024 * 1024)).toBe("5 MB");
    expect(formatFileSize(2048)).toBe("2 KB");
    expect(formatFileSize(100)).toBe("1 KB");
  });
});
