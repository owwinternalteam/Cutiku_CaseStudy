import Link from "next/link";

/** Tombol gelap "Request leave or permit" di kanan judul halaman (Figma 03, 05). */
export function RequestLeaveButton() {
  return (
    <Link
      href="/pengajuan/baru"
      className="rounded-control text-body text-text-inverse shadow-raised focus-visible:ring-ring flex h-11 items-center justify-center bg-(image:--gradient-raised) px-5 font-medium focus-visible:ring-2 focus-visible:outline-none"
    >
      Request leave or permit
    </Link>
  );
}
