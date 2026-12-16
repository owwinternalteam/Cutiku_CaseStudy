import { describe, expect, it } from "vitest";
import { checkAttachment, MAX_ATTACHMENT_MB } from "./attachment";

const MB = 1024 * 1024;

describe("checkAttachment", () => {
  it("menerima JPG, PNG, dan PDF sampai 5 MB", () => {
    expect(
      checkAttachment({ name: "scan.pdf", size: 1.2 * MB, type: "application/pdf" }),
    ).toBeNull();
    expect(checkAttachment({ name: "foto.JPG", size: 2 * MB, type: "image/jpeg" })).toBeNull();
    expect(
      checkAttachment({ name: "foto.png", size: MAX_ATTACHMENT_MB * MB, type: "image/png" }),
    ).toBeNull();
  });

  it("menerima berdasarkan ekstensi kalau browser tidak mengirim MIME", () => {
    expect(checkAttachment({ name: "surat-dokter.jpeg", size: MB, type: "" })).toBeNull();
  });

  it("menolak file lebih dari 5 MB", () => {
    expect(checkAttachment({ name: "scan.pdf", size: 8.2 * MB, type: "application/pdf" })).toBe(
      "too_large",
    );
  });

  it("menolak tipe lain, walau ukurannya kecil", () => {
    expect(checkAttachment({ name: "catatan.docx", size: 10, type: "application/msword" })).toBe(
      "wrong_type",
    );
    expect(checkAttachment({ name: "video.mp4", size: 50 * MB, type: "video/mp4" })).toBe(
      "wrong_type",
    );
  });
});
