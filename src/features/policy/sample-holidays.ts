import type { Holiday, HolidayKind } from "./types";

/** [bulan (1–12), tanggal, nama, jenis, potong saldo] */
type Entry = [number, number, string, HolidayKind, boolean?];

/** Libur nasional dan cuti bersama 2026 (DATA CONTOH dari Figma 12, SKB 3 Menteri 2026) */
const ENTRIES_2026: Entry[] = [
  [1, 1, "New Year's Day", "public_holiday"],
  [1, 16, "Isra Mi'raj", "public_holiday"],
  [2, 16, "Chinese New Year", "collective_leave"],
  [2, 17, "Chinese New Year 2577", "public_holiday"],
  [3, 18, "Nyepi", "collective_leave"],
  [3, 19, "Nyepi (Saka New Year 1948)", "public_holiday"],
  [3, 20, "Eid al-Fitr", "collective_leave"],
  [3, 21, "Eid al-Fitr 1447 H", "public_holiday"],
  [3, 22, "Eid al-Fitr 1447 H", "public_holiday"],
  [3, 23, "Eid al-Fitr", "collective_leave"],
  [3, 24, "Eid al-Fitr", "collective_leave"],
  [4, 3, "Good Friday", "public_holiday"],
  [4, 5, "Easter Sunday", "public_holiday"],
  [5, 1, "Labour Day", "public_holiday"],
  [5, 14, "Ascension of Jesus", "public_holiday"],
  [5, 15, "Ascension of Jesus", "collective_leave"],
  [5, 27, "Eid al-Adha 1447 H", "public_holiday"],
  [5, 28, "Eid al-Adha", "collective_leave"],
  [5, 31, "Vesak 2570 BE", "public_holiday"],
  [6, 1, "Pancasila Day", "public_holiday"],
  [6, 16, "Islamic New Year 1448 H", "public_holiday"],
  [8, 17, "Independence Day", "public_holiday"],
  [8, 25, "Prophet Muhammad's Birthday", "public_holiday"],
  [12, 24, "Christmas", "collective_leave", true],
  [12, 25, "Christmas Day", "public_holiday"],
];

export const SAMPLE_HOLIDAYS: Holiday[] = ENTRIES_2026.map(
  ([month, day, name, kind, deductsAnnual = false]) => ({
    id: `2026-${month}-${day}`,
    date: new Date(2026, month - 1, day),
    name,
    kind,
    deductsAnnual,
  }),
);
