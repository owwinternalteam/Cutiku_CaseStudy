import type { ReactNode } from "react";
import { PersonAvatar } from "./person-avatar";

type PersonRowProps = {
  name: string;
  /** Keterangan di bawah nama, misalnya tim. Boleh kosong (Figma 03 "team today") */
  subtitle?: string;
  avatarSrc?: string;
  /** Teks kecil sebelum trailing, misalnya "sampai 4 Des 2026" */
  meta?: string;
  /** Pill atau keterangan di ujung kanan */
  trailing?: ReactNode;
};

/**
 * Satu baris karyawan di daftar: avatar, nama, keterangan, dan label di kanan.
 * Saat di-hover baris jadi abu-abu membulat, dan garis pemisah di atasnya (milik baris sebelumnya) ikut hilang.
 */
export function PersonRow({ name, subtitle, avatarSrc, meta, trailing }: PersonRowProps) {
  return (
    <li className="border-border hover:bg-surface-muted flex items-center gap-3 border-b px-3 transition-colors duration-200 last:border-b-0 hover:rounded-sm hover:border-transparent [&:has(+li:hover)]:border-transparent">
      <PersonAvatar name={name} {...(avatarSrc ? { src: avatarSrc } : {})} />
      <div className="flex min-w-0 flex-1 items-center gap-3 py-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-body text-text-primary truncate font-medium">{name}</p>
          {subtitle ? (
            <p className="text-caption text-text-secondary truncate">{subtitle}</p>
          ) : null}
        </div>
        {meta ? (
          <span className="text-caption text-text-secondary hidden sm:inline">{meta}</span>
        ) : null}
        {trailing}
      </div>
    </li>
  );
}
