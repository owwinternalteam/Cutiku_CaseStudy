import { describe, expect, it } from "vitest";
import { getRoleHomePath } from "./role-home";

describe("getRoleHomePath", () => {
  it("admin diarahkan ke dashboard admin", () => {
    expect(getRoleHomePath("admin")).toBe("/admin");
  });

  it("karyawan diarahkan ke beranda", () => {
    expect(getRoleHomePath("employee")).toBe("/");
  });
});
