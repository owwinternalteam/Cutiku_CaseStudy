/** Satu sel CSV: kutip kalau berisi koma, kutip, atau baris baru */
function cell(value: string | number): string {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** Header + baris → teks CSV (pemisah koma, baris CRLF agar rapi dibuka di Excel) */
export function toCsv(headers: string[], rows: (string | number)[][]): string {
  return [headers, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
}

/** Unduh teks sebagai file di browser (CSV, iCal, dll.) */
export function downloadText(filename: string, text: string, type: string): void {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/** Unduh teks CSV sebagai file. BOM di depan supaya Excel membaca UTF-8. */
export function downloadCsv(filename: string, csv: string): void {
  downloadText(filename, `\uFEFF${csv}`, "text/csv;charset=utf-8");
}
