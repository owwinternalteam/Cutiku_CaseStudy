import { describe, expect, it } from "vitest";
import { z } from "zod";
import { EMPTY_FIELDS_MESSAGE, INVALID_EMAIL_MESSAGE, signInSchema } from "./schema";

function errorsFor(input: { email: string; password: string }) {
  const result = signInSchema.safeParse({ ...input, remember: false });
  return result.success ? {} : z.flattenError(result.error).fieldErrors;
}

describe("signInSchema", () => {
  it("kolom kosong memakai pesan Figma 01c di kedua kolom", () => {
    expect(errorsFor({ email: " ", password: "" })).toEqual({
      email: [EMPTY_FIELDS_MESSAGE],
      password: [EMPTY_FIELDS_MESSAGE],
    });
  });

  it("email tidak valid", () => {
    expect(errorsFor({ email: "rina", password: "x" }).email).toEqual([INVALID_EMAIL_MESSAGE]);
  });

  it("email dirapikan dari spasi", () => {
    const result = signInSchema.parse({
      email: " rina@company.com ",
      password: "x",
      remember: true,
    });
    expect(result.email).toBe("rina@company.com");
  });
});
