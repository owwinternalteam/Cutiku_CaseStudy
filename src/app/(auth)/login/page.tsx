import type { Metadata } from "next";
import Image from "next/image";
import { BrandPanel, LoginForm } from "@/features/auth";

export const metadata: Metadata = { title: "Sign in · Cutiku" };

/** Halaman masuk (B-01). Setelah berhasil, diarahkan sesuai role (B-02). */
export default function LoginPage() {
  return (
    <main className="bg-card grid min-h-dvh lg:grid-cols-[4fr_5fr]">
      <BrandPanel />
      <div className="flex flex-col items-center justify-center gap-10 px-5 py-12">
        <Image
          src="/logo.svg"
          alt="Cutiku"
          width={138}
          height={44}
          priority
          className="lg:hidden"
        />
        <div className="flex w-full max-w-100 flex-col gap-8">
          <header className="flex flex-col gap-2">
            <h1 className="text-display text-text-primary">Sign in to your account</h1>
            <p className="text-body text-text-secondary">Use the work email registered by HR.</p>
          </header>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
