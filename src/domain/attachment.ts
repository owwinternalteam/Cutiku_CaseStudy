/** Aturan lampiran pengajuan (CONTEXT.md: Lampiran). Dipakai komponen upload, schema form, dan server action. */

export const MAX_ATTACHMENT_MB = 5;

const MAX_ATTACHMENT_BYTES = MAX_ATTACHMENT_MB * 1024 * 1024;

export const ATTACHMENT_MIME_TYPES = ["image/jpeg", "image/png", "application/pdf"] as const;

const ATTACHMENT_EXTENSIONS = [".jpg", ".jpeg", ".png", ".pdf"];

export type AttachmentProblem = "too_large" | "wrong_type";

/** Cek tipe (MIME atau ekstensi) dan ukuran. `null` = lolos. */
export function checkAttachment(file: {
  name: string;
  size: number;
  type: string;
}): AttachmentProblem | null {
  const name = file.name.toLowerCase();
  const typeOk =
    (ATTACHMENT_MIME_TYPES as readonly string[]).includes(file.type) ||
    ATTACHMENT_EXTENSIONS.some((ext) => name.endsWith(ext));
  if (!typeOk) return "wrong_type";
  if (file.size > MAX_ATTACHMENT_BYTES) return "too_large";
  return null;
}
