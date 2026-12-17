import { describe, expect, it } from "vitest";
import { toDateKey } from "@/lib/calendar";
import {
  applyPatch,
  countTeamOff,
  getAutoEndDate,
  toRequestDraft,
  toSubmission,
  type RequestFormState,
} from "./request-form-state";
import { leaveRequestSchema } from "./schema";

const EVENTS = [{ id: "own-marriage", name: "Own marriage", days: 3 }];
const base: RequestFormState = {
  group: "leave",
  durationUnit: "full_day",
  reason: "",
  attachment: null,
};
const key = (date?: Date) => (date ? toDateKey(date) : undefined);

describe("tanggal selesai otomatis", () => {
  it("cuti khusus: jatah hari kerja peristiwa (Figma 04k)", () => {
    const state = {
      ...base,
      type: "special" as const,
      specialEventId: "own-marriage",
      startDate: new Date(2026, 11, 14),
    };
    expect(key(getAutoEndDate(state, EVENTS, []))).toBe("2026-12-16");
    expect(toRequestDraft(state, EVENTS, []).typeDetail).toBe("Own marriage (3 days)");
  });

  it("cuti melahirkan: 3 bulan kalender (Figma 04l)", () => {
    const state = { ...base, type: "maternity" as const, startDate: new Date(2027, 1, 1) };
    expect(key(getAutoEndDate(state, EVENTS, []))).toBe("2027-04-30");
  });

  it("jenis lain diisi sendiri", () => {
    const state = { ...base, type: "annual" as const, startDate: new Date(2026, 11, 21) };
    expect(getAutoEndDate(state, EVENTS, [])).toBeUndefined();
  });
});

describe("isian yang dikirim", () => {
  it("izin telat: tanggal selesai sama dengan mulai, satuan setengah hari pagi", () => {
    const state: RequestFormState = {
      ...base,
      group: "permit",
      type: "late",
      startDate: new Date(2026, 11, 21),
      time: "10:00",
      reason: "Doctor appointment",
    };
    const result = leaveRequestSchema.safeParse(toSubmission(state, EVENTS, []));
    expect(result.success).toBe(true);
    expect(result.data?.durationUnit).toBe("half_day_morning");
    expect(key(result.data?.endDate)).toBe("2026-12-21");
  });

  it("cuti sakit lebih dari 1 hari tanpa surat dokter ditolak", () => {
    const state: RequestFormState = {
      ...base,
      type: "sick",
      startDate: new Date(2026, 11, 21),
      endDate: new Date(2026, 11, 22),
      reason: "Flu",
    };
    const result = leaveRequestSchema.safeParse(toSubmission(state, EVENTS, []));
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual(["attachmentName"]);
  });

  it("setengah hari untuk lebih dari 1 hari ditolak", () => {
    const state: RequestFormState = {
      ...base,
      type: "annual",
      startDate: new Date(2026, 11, 21),
      endDate: new Date(2026, 11, 22),
      durationUnit: "half_day_morning",
      reason: "Family event",
    };
    const result = leaveRequestSchema.safeParse(toSubmission(state, EVENTS, []));
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual(["durationUnit"]);
  });
});

describe("rekan tim yang off", () => {
  const absences = [
    { memberId: "andi", start: new Date(2026, 11, 16), end: new Date(2026, 11, 18) },
    { memberId: "dewi", start: new Date(2026, 11, 16), end: new Date(2026, 11, 17) },
    { memberId: "andi", start: new Date(2026, 11, 21), end: new Date(2026, 11, 21) },
    { memberId: "gita", start: new Date(2026, 11, 22), end: new Date(2026, 11, 22) },
  ];

  it("dihitung per orang yang off di rentang tanggal", () => {
    expect(countTeamOff(absences, new Date(2026, 11, 17), new Date(2026, 11, 21))).toBe(2);
    expect(countTeamOff(absences, new Date(2026, 11, 23), new Date(2026, 11, 23))).toBe(0);
  });
});

describe("perubahan isian", () => {
  it("ganti kartu memulai ulang jenis dan isian khusus jenis", () => {
    const state: RequestFormState = { ...base, type: "special", specialEventId: "own-marriage" };
    const next = applyPatch(state, { group: "permit" });
    expect(next.type).toBe("late");
    expect(next.specialEventId).toBeUndefined();
  });

  it("setengah hari kembali ke hari penuh kalau rentang lebih dari 1 hari", () => {
    const state: RequestFormState = {
      ...base,
      type: "annual",
      startDate: new Date(2026, 11, 21),
      endDate: new Date(2026, 11, 21),
      durationUnit: "half_day_morning",
    };
    expect(applyPatch(state, { endDate: new Date(2026, 11, 22) }).durationUnit).toBe("full_day");
  });
});
