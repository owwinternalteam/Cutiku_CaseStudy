import { describe, expect, it } from "vitest";
import { findSampleAccountRole } from "./sample-accounts";

describe("findSampleAccountRole", () => {
  it("mengenali akun karyawan dan admin contoh, tanpa peduli huruf besar", () => {
    expect(findSampleAccountRole("Rina@Company.com", "cutiku-demo")).toBe("employee");
    expect(findSampleAccountRole("anggraini@company.com", "cutiku-demo")).toBe("admin");
  });

  it("password salah atau email tidak dikenal ditolak", () => {
    expect(findSampleAccountRole("rina@company.com", "salah")).toBeNull();
    expect(findSampleAccountRole("orang@company.com", "cutiku-demo")).toBeNull();
  });
});
