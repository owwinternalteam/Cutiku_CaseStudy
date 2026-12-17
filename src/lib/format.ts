const LOCALE = "en-GB";

// Singkatan bulan selalu 3 huruf. Intl en-GB menulis September sebagai "Sept", jadi tidak dipakai.
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function shortMonth(date: Date): string {
  return SHORT_MONTHS[date.getMonth()] ?? "";
}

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
  return `${formatDayMonth(date)} ${date.getFullYear()}`;
}

/** "Thu, 17 Dec 2026" (popover kalender tim) */
export function formatWeekdayDate(date: Date): string {
  const weekday = new Intl.DateTimeFormat(LOCALE, { weekday: "short" }).format(date);
  return `${weekday}, ${formatShortDate(date)}`;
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

/** "30 Nov" (tanpa tahun) */
export function formatDayMonth(date: Date): string {
  return `${date.getDate()} ${shortMonth(date)}`;
}

/**
 * Rentang tanggal ringkas sesuai Figma:
 * "8 Dec 2026", "17–18 Dec 2026", "28 Nov – 2 Dec 2026", "30 Dec 2026 – 2 Jan 2027"
 */
export function formatDateRange(start: Date, end: Date): string {
  const sameYear = start.getFullYear() === end.getFullYear();
  const sameMonth = sameYear && start.getMonth() === end.getMonth();
  if (sameMonth && start.getDate() === end.getDate()) return formatShortDate(start);
  if (sameMonth) return `${start.getDate()}–${formatShortDate(end)}`;
  if (sameYear) return `${formatDayMonth(start)} – ${formatShortDate(end)}`;
  return `${formatShortDate(start)} – ${formatShortDate(end)}`;
}

/** Rentang tanpa tahun (baris orang di popover kalender, Figma 10b): "8 Dec", "16–18 Dec", "28 Nov – 2 Dec" */
export function formatDayRange(start: Date, end: Date): string {
  const sameMonth =
    start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth();
  if (sameMonth && start.getDate() === end.getDate()) return formatDayMonth(start);
  if (sameMonth) return `${start.getDate()}–${formatDayMonth(end)}`;
  return `${formatDayMonth(start)} – ${formatDayMonth(end)}`;
}

/** "30 Nov 2026, 16:20" (jam 24) */
export function formatDateTime(date: Date): string {
  const time = new Intl.DateTimeFormat(LOCALE, { hour: "2-digit", minute: "2-digit" }).format(date);
  return `${formatShortDate(date)}, ${time}`;
}

/** Angka bertanda dengan minus tipografis: -1 → "−1", 12 → "+12" */
export function formatSigned(value: number): string {
  return `${value < 0 ? "−" : "+"}${Math.abs(value)}`;
}

/** Perubahan saldo bertanda: -2 → "−2 days", 5 → "+5 days", 1 → "+1 day" */
export function formatSignedDays(days: number): string {
  return `${formatSigned(days).charAt(0)}${formatDays(Math.abs(days))}`;
}

/** Selisih kurang dari 3 jam: "Just now", "5 minutes ago", "1 hour ago". Selain itu `null`. */
function formatRecent(minutes: number): string | null {
  if (minutes < 0 || minutes >= 180) return null;
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
}

/**
 * Waktu notifikasi: "Just now", "5 minutes ago", "1 hour ago" (kurang dari 3 jam, Figma 08n),
 * lalu "Today, 11:40", "Yesterday, 11:30", selain itu "1 Dec 2026, 15:20" (Figma 02)
 */
export function formatRelativeDateTime(date: Date, now: Date): string {
  const recent = formatRecent(Math.floor((now.getTime() - date.getTime()) / 60_000));
  if (recent) return recent;
  const dayDiff = Math.round(
    (new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() -
      new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()) /
      86_400_000,
  );
  if (dayDiff !== 0 && dayDiff !== 1) return formatDateTime(date);
  const time = formatDateTime(date).split(", ")[1] ?? "";
  return `${dayDiff === 0 ? "Today" : "Yesterday"}, ${time}`;
}

/** "Dec 2026": nama bulan singkat 3 huruf, dipakai judul semua kalender */
export function formatMonthYear(date: Date): string {
  return `${shortMonth(date)} ${date.getFullYear()}`;
}

/** 8_598_323 → "8.2 MB", 2048 → "2 KB" (ukuran lampiran) */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${Number((bytes / (1024 * 1024)).toFixed(1))} MB`;
}

/** Label di tengah kalimat: "Annual leave" → "annual leave"; singkatan seperti "WFH" tetap */
export function midSentence(label: string): string {
  return /^[A-Z][a-z]/.test(label) ? label.charAt(0).toLowerCase() + label.slice(1) : label;
}
