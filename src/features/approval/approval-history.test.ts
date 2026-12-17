import { describe, expect, it } from "vitest";
import {
  decisionLine,
  decisionSummary,
  DEFAULT_HISTORY_FILTER,
  filterHistory,
  historySummary,
  type HistoryFilter,
} from "./approval-history";
import { SAMPLE_HISTORY } from "./sample-history";
import type { DecidedRequest } from "./types";

const NOW = new Date(2026, 11, 3, 10, 0);
const byId = (id: string) => SAMPLE_HISTORY.find((r) => r.id === id) as DecidedRequest;
const ids = (filter: Partial<HistoryFilter>) =>
  filterHistory(SAMPLE_HISTORY, { ...DEFAULT_HISTORY_FILTER, ...filter }, NOW).map((r) => r.id);

describe("riwayat approval", () => {
  it("menulis baris kartu dan kalimat keputusan seperti Figma 14–14c", () => {
    expect(decisionSummary(byId("h-bs-wfh"))).toBe(
      "WFH · 28 Dec 2026 · 1 day · decided 3 Dec, 12:00",
    );
    expect(decisionLine(byId("h-ra-wfh"))).toBe(
      "Approved by HR Admin 01 · 1 Dec 2026, 15:20 — No note added. Rina was notified.",
    );
    expect(decisionLine(byId("h-dk-cancel"))).toBe(
      "Cancellation approved by HR Admin 01 · 1 Dec 2026, 09:15 — The leave was originally approved on 18 Nov 2026. Dewi was notified.",
    );
    expect(decisionLine(byId("h-ra-rejected"))).toContain('— "Overlaps with month-end closing.');
  });

  it("mengurutkan keputusan terbaru dulu dan menyaring keputusan", () => {
    expect(ids({})[0]).toBe("h-bs-wfh");
    expect(ids({ sort: "oldest" })[0]).toBe("h-ra-rejected");
    expect(ids({ decision: "rejected" })).toEqual(["h-ra-rejected"]);
    expect(ids({ type: "cancellation" })).toEqual(["h-dk-cancel", "h-lh-cancel"]);
  });

  it("meringkas jumlah keputusan di bawah judul", () => {
    expect(historySummary(SAMPLE_HISTORY, 7, DEFAULT_HISTORY_FILTER)).toBe(
      "7 decisions · 4 approved · 1 rejected · newest first",
    );
    expect(historySummary(SAMPLE_HISTORY, 1, DEFAULT_HISTORY_FILTER)).toBe(
      "Showing 1 of 7 decisions",
    );
  });
});
