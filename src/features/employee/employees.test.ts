import { describe, expect, it } from "vitest";
import {
  employeeStatus,
  employeesCsv,
  filterEmployees,
  findByEmail,
  joinSummary,
  leaveLeftNote,
  proratedEntitlement,
  wfhLabel,
} from "./employees";
import { SAMPLE_EMPLOYEES } from "./sample-employees";
import type { Employee, EmployeeRules } from "./types";

const RULES: EmployeeRules = {
  annualAllowanceDays: 12,
  waitingPeriodMonths: 3,
  allowWfhDuringWaiting: true,
};
const TODAY = new Date(2026, 11, 16);
const byId = (id: string) => SAMPLE_EMPLOYEES.find((e) => e.id === id) as Employee;
const statusOf = (e: Employee) => employeeStatus(e, TODAY, RULES);

describe("data karyawan", () => {
  it("menghitung prorata 1 hari per bulan penuh", () => {
    expect(proratedEntitlement(new Date(2027, 0, 4), 2027, 12)).toBe(11);
    expect(proratedEntitlement(new Date(2026, 9, 5), 2026, 12)).toBe(2);
    expect(proratedEntitlement(new Date(2026, 5, 1), 2026, 12)).toBe(7);
    expect(proratedEntitlement(new Date(2021, 2, 3), 2026, 12)).toBe(12);
  });

  it("menentukan status dan keterangan sisa cuti sesuai Figma 13", () => {
    expect(statusOf(byId("ra"))).toBe("active");
    expect(leaveLeftNote(byId("ra"), "active", RULES)).toBe("2 pending");
    expect(statusOf(byId("fn"))).toBe("waiting");
    expect(leaveLeftNote(byId("fn"), "waiting", RULES)).toBe("locked until 5 Jan");
    expect(statusOf(byId("bs"))).toBe("inactive");
  });

  it("menulis jatah WFH dan ringkasan karyawan baru", () => {
    expect(wfhLabel({ kind: "per_month", days: 4 })).toBe("4 / month");
    expect(wfhLabel({ kind: "none" })).toBe("No WFH");
    expect(joinSummary(new Date(2027, 0, 4), RULES)).toBe(
      "Joining 4 Jan 2027 → 11 days prorated for 2027. Can request leave from 4 Apr 2027; WFH allowed right away.",
    );
  });

  it("menolak email yang sudah dipakai, kecuali milik sendiri", () => {
    expect(findByEmail(SAMPLE_EMPLOYEES, " RINA@company.com")?.name).toBe("Rina Anggraini");
    expect(findByEmail(SAMPLE_EMPLOYEES, "rina@company.com", "ra")).toBeUndefined();
  });

  it("menyaring berdasarkan nama/email, tim, dan status", () => {
    const names = (filter: Parameters<typeof filterEmployees>[1]) =>
      filterEmployees(SAMPLE_EMPLOYEES, filter, statusOf).map((e) => e.name);
    expect(names({ query: "SARI", team: "all", status: "all" })).toEqual(["Sari Dewanti"]);
    expect(names({ query: "", team: "Engineering", status: "all" })).toEqual([
      "Hendra Gunawan",
      "Putri Ayu",
    ]);
    expect(names({ query: "", team: "all", status: "waiting" })).toEqual(["Fajar Nugraha"]);
  });

  it("menyiapkan baris CSV, karyawan nonaktif tanpa saldo", () => {
    const [headers, rows] = employeesCsv([byId("ra"), byId("bs")], statusOf);
    expect(headers[0]).toBe("Name");
    expect(rows[0]).toEqual([
      "Rina Anggraini",
      "rina@company.com",
      "Marketing",
      "1 Feb 2022",
      6,
      "4 / month",
      "Active",
    ]);
    expect(rows[1]?.slice(4)).toEqual(["", "", "Inactive"]);
  });
});
