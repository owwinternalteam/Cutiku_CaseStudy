"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { getRoleHomePath } from "./role-home";
import { findSampleAccountRole } from "./sample-accounts";
import { CREDENTIAL_ERROR_MESSAGE, type SignInState, signInSchema } from "./schema";

/** Masuk dengan email kerja dan password (B-01), lalu arahkan sesuai role (B-02). */
export async function signInAction(
  _previous: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const input = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    remember: formData.get("remember") === "on",
  };
  const parsed = signInSchema.safeParse(input);
  if (!parsed.success) {
    const errors = z.flattenError(parsed.error).fieldErrors;
    return {
      email: input.email,
      fieldErrors: { email: errors.email?.[0], password: errors.password?.[0] },
    };
  }

  const role = findSampleAccountRole(parsed.data.email, parsed.data.password);
  if (!role) {
    return { email: parsed.data.email, fieldErrors: {}, formError: CREDENTIAL_ERROR_MESSAGE };
  }
  redirect(getRoleHomePath(role));
}
