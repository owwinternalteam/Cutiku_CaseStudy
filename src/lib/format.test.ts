import { describe, expect, it } from "vitest";
import {
  formatCount,
  formatDate,
  formatDateRange,
  formatDateTime,
  formatDayMonth,
  formatDayRange,
  formatDays,
  formatFileSize,
  formatLongDate,
  formatMonthYear,
  formatPercent,
  formatRelativeDateTime,
  formatShortDate,
  formatSigned,
  formatSignedDays,
  formatWeekdayDate,
  midSentence,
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

  it("menulis tanggal tanpa nama hari", () => {
    expect(formatDate(new Date(2026, 11, 31))).toBe("31 December 2026");
  });

  it("menulis jumlah hari, tunggal untuk 1 hari", () => {
    expect(formatDays(1)).toBe("1 day");
    expect(formatDays(6)).toBe("6 days");
    expect(formatDays(0.5)).toBe("0.5 days");
  });

  it("menulis tanggal tanpa tahun", () => {
    expect(formatDayMonth(new Date(2026, 10, 30))).toBe("30 Nov");
  });

  it.each([
    [new Date(2026, 11, 8), new Date(2026, 11, 8), "8 Dec 2026"],
    [new Date(2026, 11, 17), new Date(2026, 11, 18), "17–18 Dec 2026"],
    [new Date(2026, 10, 28), new Date(2026, 11, 2), "28 Nov – 2 Dec 2026"],
    [new Date(2026, 11, 30), new Date(2027, 0, 2), "30 Dec 2026 – 2 Jan 2027"],
  ])("menulis rentang %s – %s jadi %s", (start, end, expected) => {
    expect(formatDateRange(start, end)).toBe(expected);
  });

  it.each([
    [new Date(2026, 11, 8), new Date(2026, 11, 8), "8 Dec"],
    [new Date(2026, 11, 16), new Date(2026, 11, 18), "16–18 Dec"],
    [new Date(2026, 10, 28), new Date(2026, 11, 2), "28 Nov – 2 Dec"],
  ])("menulis rentang tanpa tahun %s – %s jadi %s", (start, end, expected) => {
    expect(formatDayRange(start, end)).toBe(expected);
  });

  it("menulis tanggal dan jam 24", () => {
    expect(formatDateTime(new Date(2026, 10, 30, 16, 20))).toBe("30 Nov 2026, 16:20");
  });

  it("menulis perubahan saldo bertanda", () => {
    expect(formatSignedDays(-2)).toBe("−2 days");
    expect(formatSignedDays(5)).toBe("+5 days");
    expect(formatSignedDays(1)).toBe("+1 day");
  });

  it("menulis angka bertanda", () => {
    expect(formatSigned(12)).toBe("+12");
    expect(formatSigned(-1)).toBe("−1");
  });

  it("menulis waktu relatif untuk notifikasi", () => {
    const now = new Date(2026, 11, 3, 15, 0);
    expect(formatRelativeDateTime(new Date(2026, 11, 3, 11, 40), now)).toBe("Today, 11:40");
    expect(formatRelativeDateTime(new Date(2026, 11, 2, 11, 30), now)).toBe("Yesterday, 11:30");
    expect(formatRelativeDateTime(new Date(2026, 11, 1, 15, 20), now)).toBe("1 Dec 2026, 15:20");
  });

  it("menulis waktu baru-baru ini untuk notifikasi admin", () => {
    const now = new Date(2026, 11, 3, 15, 0);
    expect(formatRelativeDateTime(new Date(2026, 11, 3, 14, 59, 30), now)).toBe("Just now");
    expect(formatRelativeDateTime(new Date(2026, 11, 3, 14, 59), now)).toBe("1 minute ago");
    expect(formatRelativeDateTime(new Date(2026, 11, 3, 14, 15), now)).toBe("45 minutes ago");
    expect(formatRelativeDateTime(new Date(2026, 11, 3, 14, 0), now)).toBe("1 hour ago");
    expect(formatRelativeDateTime(new Date(2026, 11, 3, 12, 30), now)).toBe("2 hours ago");
    expect(formatRelativeDateTime(new Date(2026, 11, 3, 12, 0), now)).toBe("Today, 12:00");
  });

  it("menulis bulan dan tahun untuk judul kalender", () => {
    expect(formatMonthYear(date)).toBe("Dec 2026");
  });

  it("singkatan bulan selalu 3 huruf, termasuk September", () => {
    const september = new Date(2027, 8, 2);
    expect(formatMonthYear(september)).toBe("Sep 2027");
    expect(formatShortDate(september)).toBe("2 Sep 2027");
    expect(formatDayMonth(september)).toBe("2 Sep");
  });

  it("menulis tanggal dengan hari singkat", () => {
    expect(formatWeekdayDate(new Date(2026, 11, 17))).toBe("Thu, 17 Dec 2026");
  });

  it("menulis ukuran file dalam KB atau MB", () => {
    expect(formatFileSize(8.2 * 1024 * 1024)).toBe("8.2 MB");
    expect(formatFileSize(5 * 1024 * 1024)).toBe("5 MB");
    expect(formatFileSize(2048)).toBe("2 KB");
    expect(formatFileSize(100)).toBe("1 KB");
  });
});

describe("midSentence", () => {
  it("huruf pertama kecil, singkatan tetap", () => {
    expect(midSentence("Annual leave")).toBe("annual leave");
    expect(midSentence("WFH")).toBe("WFH");
  });
});
