import { describe, expect, it } from "vitest";
import { getTeamCapacity } from "./team-capacity";

describe("getTeamCapacity", () => {
  it("menghitung pengaju ikut off bersama rekan timnya", () => {
    expect(getTeamCapacity(2, 8, 30)).toEqual({ off: 3, teamSize: 8, percent: 38, atLimit: true });
  });

  it("peringatan muncul tepat di batas, sesuai aturan '≥ 30%'", () => {
    expect(getTeamCapacity(2, 10, 30).atLimit).toBe(true);
    expect(getTeamCapacity(1, 10, 30).atLimit).toBe(false);
  });

  it("tidak ada rekan off: hanya pengaju", () => {
    expect(getTeamCapacity(0, 8, 30)).toEqual({ off: 1, teamSize: 8, percent: 13, atLimit: false });
  });

  it("tim kosong tidak membagi dengan nol", () => {
    expect(getTeamCapacity(0, 0, 30)).toEqual({ off: 1, teamSize: 0, percent: 0, atLimit: false });
  });
});
