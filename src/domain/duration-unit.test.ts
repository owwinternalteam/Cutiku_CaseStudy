import { describe, expect, it } from "vitest";
import { isHalfDayAllowed } from "./duration-unit";

describe("isHalfDayAllowed", () => {
  it("boleh setengah hari hanya untuk pengajuan 1 hari", () => {
    expect(isHalfDayAllowed(1)).toBe(true);
    expect(isHalfDayAllowed(2)).toBe(false);
    expect(isHalfDayAllowed(0)).toBe(false);
  });
});
