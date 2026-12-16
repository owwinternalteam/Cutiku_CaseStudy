const LOCALE = "en-GB";

/** "Thursday 3 December 2026" (tanpa koma, sesuai Figma) */
export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
    .format(date)
    .replace(",", "");
}

/** "4 Dec 2026" */
export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
    .format(date)
    .replace(".", "");
}

/** "Thu 3 Dec 2026, 14:05" (tanpa koma setelah hari, sesuai Figma) */
export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(date)
    .replace(",", "");
}

/** 6 of 42 → "14%" */
export function formatPercent(part: number, total: number): string {
  if (total <= 0) return "0%";
  return `${Math.round((part / total) * 100)}%`;
}

/** 6 → "06" (angka di kartu ringkasan) */
export function formatCount(value: number): string {
  return String(value).padStart(2, "0");
}
