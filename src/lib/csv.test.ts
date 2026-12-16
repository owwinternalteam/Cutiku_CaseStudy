import { describe, expect, it } from "vitest";
import { toCsv } from "./csv";

describe("toCsv", () => {
  it("menulis header dan baris, mengutip sel yang berisi koma atau kutip", () => {
    expect(
      toCsv(
        ["Name", "Days"],
        [
          ["Rina Anggraini", 2],
          ['Andi "AW", Jr', 0.5],
        ],
      ),
    ).toBe('Name,Days\r\nRina Anggraini,2\r\n"Andi ""AW"", Jr",0.5');
  });
});
