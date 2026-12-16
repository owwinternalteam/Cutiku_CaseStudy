import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DurationUnitSelect } from "./duration-unit-select";
import { SegmentedTabs } from "./segmented-tabs";

const noop = () => undefined;

describe("DurationUnitSelect", () => {
  it("tiga pilihan sebagai radio, pilihan aktif ditandai", () => {
    const html = renderToStaticMarkup(
      <DurationUnitSelect value="half_day_morning" onChange={noop} halfDayAllowed />,
    );
    expect(html).toContain('role="radiogroup"');
    expect(html.match(/role="radio"/g)).toHaveLength(3);
    expect(html).toMatch(/aria-checked="true"[^>]*>Half day \(morning\)</);
    expect(html).toContain("Half day is only available for 1-day requests.");
    expect(html).not.toContain('disabled=""');
  });

  it("setengah hari dinonaktifkan untuk pengajuan lebih dari 1 hari", () => {
    const html = renderToStaticMarkup(
      <DurationUnitSelect value="full_day" onChange={noop} halfDayAllowed={false} />,
    );
    expect(html.match(/disabled=""/g)).toHaveLength(2);
    expect(html).toMatch(/aria-checked="true"[^>]*>Full day</);
  });
});

describe("SegmentedTabs", () => {
  it("default tetap tab filter (dipakai dashboard A-01)", () => {
    const html = renderToStaticMarkup(
      <SegmentedTabs
        label="Filter"
        value="all"
        onChange={noop}
        tabs={[
          { value: "all", label: "All" },
          { value: "wfh", label: "WFH" },
        ]}
      />,
    );
    expect(html).toContain('role="tablist"');
    expect(html).toMatch(/role="tab" aria-selected="true"/);
  });
});
