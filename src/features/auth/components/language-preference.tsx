"use client";

import { useState } from "react";
import { SelectMenu } from "@/components/shared/select-menu";

// Aplikasi baru tersedia dalam bahasa Inggris (B-05). Tambah pilihan di sini begitu terjemahan siap.
const LANGUAGES = [{ value: "en", label: "English" }];

/** Pilihan bahasa di kartu Preferences (Figma 08p). */
export function LanguagePreference() {
  const [language, setLanguage] = useState("en");
  return (
    <div className="flex flex-col gap-4 px-3 pb-3">
      <div className="flex flex-col gap-2">
        <label htmlFor="profile-language" className="text-caption text-text-primary">
          Language
        </label>
        <SelectMenu
          id="profile-language"
          value={language}
          onChange={setLanguage}
          options={LANGUAGES}
          placeholder="Choose a language"
        />
      </div>
      <p className="text-caption text-text-secondary">Used for menus, buttons and messages.</p>
    </div>
  );
}
