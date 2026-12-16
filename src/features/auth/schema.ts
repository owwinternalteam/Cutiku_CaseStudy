import { z } from "zod";

// Pesan validasi sesuai Figma 01c. Dipakai form (pesan per kolom) dan server action.
export const EMPTY_FIELDS_MESSAGE = "Enter your email and password first.";
export const INVALID_EMAIL_MESSAGE = "Enter a valid work email.";
export const CREDENTIAL_ERROR_MESSAGE = "Incorrect email or password. Please try again.";

export const signInSchema = z.object({
  email: z.string().trim().min(1, EMPTY_FIELDS_MESSAGE).pipe(z.email(INVALID_EMAIL_MESSAGE)),
  password: z.string().min(1, EMPTY_FIELDS_MESSAGE),
  remember: z.boolean(),
});

export type SignInState = {
  /** Isian terakhir, supaya email tidak hilang setelah gagal masuk */
  email: string;
  fieldErrors: { email?: string; password?: string };
  /** Pesan di atas form (Figma 01b) */
  formError?: string;
};
