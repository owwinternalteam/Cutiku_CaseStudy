"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { signInAction } from "../actions";
import type { SignInState } from "../schema";
import { FormField } from "./form-field";
import { PasswordInput } from "./password-input";

const INITIAL_STATE: SignInState = { email: "", fieldErrors: {} };

const BUTTON =
  "text-body-lg rounded-control focus-visible:ring-ring flex h-11 w-full items-center justify-center gap-2 font-medium transition-opacity focus-visible:ring-2 focus-visible:outline-none";

/** Form masuk (Figma 01, 01b error kredensial, 01c validasi kolom). */
export function LoginForm() {
  const [state, formAction, pending] = useActionState(signInAction, INITIAL_STATE);
  const { email: emailError, password: passwordError } = state.fieldErrors;

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {state.formError ? (
        <p
          role="alert"
          className="bg-surface-danger-tint border-destructive/40 text-body text-destructive rounded-control border px-4 py-3"
        >
          {state.formError}
        </p>
      ) : null}
      <FormField id="email" label="Work email" error={emailError}>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="name@company.com"
          defaultValue={state.email}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? "email-error" : undefined}
        />
      </FormField>
      <FormField id="password" label="Password" error={passwordError}>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter password"
          aria-invalid={passwordError ? true : undefined}
          aria-describedby={passwordError ? "password-error" : undefined}
        />
      </FormField>
      <label className="text-body text-text-secondary flex items-center gap-2.5 self-start">
        <input
          type="checkbox"
          name="remember"
          className="border-surface-divider accent-primary size-4.5 rounded-xs"
        />
        Remember me
      </label>
      <button
        type="submit"
        disabled={pending}
        className={`${BUTTON} text-text-inverse shadow-raised bg-(image:--gradient-raised) disabled:opacity-70`}
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <div className="text-body text-text-placeholder flex items-center gap-3" aria-hidden>
        <span className="bg-surface-divider h-px flex-1" />
        or
        <span className="bg-surface-divider h-px flex-1" />
      </div>
      <button
        type="button"
        disabled
        title="Available once Google sign-in is connected"
        className={`${BUTTON} border-surface-divider bg-card text-text-primary border disabled:cursor-not-allowed disabled:opacity-60`}
      >
        <span
          aria-hidden
          className="text-caption bg-(image:--gradient-kind-wfh) bg-clip-text font-bold text-transparent"
        >
          G
        </span>
        Sign in with Google
      </button>
      <p className="text-body text-text-secondary text-center">
        No account yet or forgot your password? Contact your HR team.
      </p>
    </form>
  );
}
