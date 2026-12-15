// Next.js 16 sudah tidak punya `next lint`. Jalankan `pnpm lint` (eslint .).
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
    "src/types/database.ts",
  ]),

  // Aturan kebersihan kode untuk semua file
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/ban-ts-comment": [
        "error",
        { "ts-expect-error": "allow-with-description" },
      ],
      "@typescript-eslint/consistent-type-imports": "error",
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-nested-ternary": "error",
      "prefer-const": "error",
      eqeqeq: ["error", "smart"],
      complexity: ["warn", 12],
      "max-lines": ["warn", { max: 250, skipBlankLines: true, skipComments: true }],
      "max-params": ["warn", 3],
      "no-restricted-syntax": [
        "error",
        {
          // Jangan hardcode warna. Pakai token dari globals.css (bg-primary, text-muted-foreground, dst)
          selector: "Literal[value=/\\[#[0-9a-fA-F]{3,8}\\]/]",
          message: "Jangan hardcode warna. Pakai token Tailwind dari globals.css.",
        },
      ],
    },
  },

  // Batas antar layer (lihat ARCHITECTURE.md)
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/*/*"],
              message: "Import fitur lain hanya dari index-nya: '@/features/<fitur>'.",
            },
            {
              group: ["../../*"],
              message: "Pakai alias '@/...' untuk import lintas folder.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/domain/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "react",
                "react-dom",
                "next",
                "next/*",
                "@supabase/*",
                "@/features/*",
                "@/components/*",
                "@/lib/supabase/*",
              ],
              message: "src/domain harus TypeScript murni.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/components/**/*.{ts,tsx}", "src/lib/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/*"],
              message: "components dan lib tidak boleh bergantung ke features.",
            },
          ],
        },
      ],
    },
  },
  {
    // shadcn generate kode yang kadang melanggar aturan di atas; jangan dipaksa
    files: ["src/components/ui/**"],
    rules: { "max-lines": "off", complexity: "off" },
  },
]);
