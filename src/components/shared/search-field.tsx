import { Search } from "lucide-react";

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  /** Juga jadi label untuk pembaca layar, misalnya "Search name or email" */
  placeholder: string;
};

/**
 * Kolom cari lokal yang menyaring daftar di halaman itu saja (karyawan, hari libur).
 * Beda dengan pencarian global ⌘K di baris atas yang mencari ke seluruh aplikasi.
 */
export function SearchField({ value, onChange, placeholder }: SearchFieldProps) {
  return (
    <label className="rounded-control bg-surface-default text-body focus-within:ring-ring flex h-11 items-center gap-2 px-3 focus-within:ring-2 sm:w-60">
      <Search className="text-icon-secondary size-5 shrink-0" strokeWidth={2.25} aria-hidden />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="text-text-primary placeholder:text-text-placeholder min-w-0 flex-1 bg-transparent outline-none"
      />
    </label>
  );
}
