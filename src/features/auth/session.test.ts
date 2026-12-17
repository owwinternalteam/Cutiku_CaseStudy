import { describe, expect, it } from "vitest";
import { getAccessRedirect, parseSessionRole } from "./session";

describe("parseSessionRole", () => {
  it("hanya menerima role yang dikenal", () => {
    expect(parseSessionRole("admin")).toBe("admin");
    expect(parseSessionRole("employee")).toBe("employee");
    expect(parseSessionRole("superadmin")).toBeNull();
    expect(parseSessionRole(undefined)).toBeNull();
  });
});

describe("getAccessRedirect", () => {
  it("belum masuk diarahkan ke login, kecuali sudah di halaman login", () => {
    expect(getAccessRedirect("/", null)).toBe("/login");
    expect(getAccessRedirect("/admin/antrian", null)).toBe("/login");
    expect(getAccessRedirect("/login", null)).toBeNull();
  });

  it("sudah masuk lalu buka login diarahkan ke beranda role-nya", () => {
    expect(getAccessRedirect("/login", "employee")).toBe("/");
    expect(getAccessRedirect("/login", "admin")).toBe("/admin");
  });

  it("karyawan tidak bisa membuka area admin", () => {
    expect(getAccessRedirect("/admin", "employee")).toBe("/");
    expect(getAccessRedirect("/admin/notifikasi", "employee")).toBe("/");
    expect(getAccessRedirect("/riwayat/req-1", "employee")).toBeNull();
  });

  it("admin diarahkan ke area admin kalau membuka halaman karyawan", () => {
    expect(getAccessRedirect("/riwayat", "admin")).toBe("/admin");
    expect(getAccessRedirect("/administrasi", "admin")).toBe("/admin");
    expect(getAccessRedirect("/admin/kebijakan/preview", "admin")).toBeNull();
  });
});
