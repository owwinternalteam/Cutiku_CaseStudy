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

/** 6 of 42 → "14%" */
export function formatPercent(part: number, total: number): string {
  if (total <= 0) return "0%";
  return `${Math.round((part / total) * 100)}%`;
}

/** 6 → "06" (angka di kartu ringkasan) */
export function formatCount(value: number): string {
  return String(value).padStart(2, "0");
}

/** "31 December 2026" */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long", year: "numeric" }).format(
    date,
  );
}

/** 1 → "1 day", 6 → "6 days", 0.5 → "0.5 days" (sesuai Figma) */
export function formatDays(days: number): string {
  return `${days} ${days === 1 ? "day" : "days"}`;
}
