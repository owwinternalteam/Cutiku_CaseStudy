import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { buildRequestSummary } from "../request-summary";
import { RequestSummaryPanel } from "./request-summary-panel";

const context = {
  annualAvailable: 6,
  wfh: { usedThisMonth: 2, monthlyQuota: 4, monthLabel: "December" },
  holidays: [],
  lateDeductionDays: 0.5,
  teamOff: { out: 3, size: 8 },
  teamCapacityPercent: 30,
};

describe("RequestSummaryPanel", () => {
  it("menampilkan saldo sesudah, rincian, catatan, dan peringatan", () => {
    const summary = buildRequestSummary(
      { type: "annual", startDate: new Date(2026, 11, 14), endDate: new Date(2026, 11, 16) },
      context,
    );
    const html = renderToStaticMarkup(
      <RequestSummaryPanel summary={summary} actions={<button>Submit request</button>} />,
    );
    expect(html).toContain("Balance after this");
    expect(html).toContain("3 workdays");
    expect(html).toContain("Many teammates are off");
    expect(html).toContain("--gradient-summary-balance");
    expect(html).toContain("Submit request");
  });

  it("peringatan merah memakai role alert", () => {
    const summary = buildRequestSummary({}, context, { showMissing: true });
    const html = renderToStaticMarkup(<RequestSummaryPanel summary={summary} />);
    expect(html).toContain('role="alert"');
    expect(html).toContain("Complete the required fields");
  });
});
