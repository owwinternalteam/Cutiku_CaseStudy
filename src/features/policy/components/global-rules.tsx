"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { describeGlobalRules } from "../global-rules";
import type { GlobalSettings } from "../types";
import { GlobalRulesForm } from "./global-rules-form";
import { RuleTile } from "./rule-tile";

/** Bagian "Global rules": tile aturan umum dan drawer untuk mengubahnya. */
export function GlobalRules({ settings: initialSettings }: { settings: GlobalSettings }) {
  // Sementara disimpan di state lokal. Simpan ke database lewat server action di PR berikutnya.
  const [settings, setSettings] = useState(initialSettings);
  const [editing, setEditing] = useState(false);

  return (
    <section aria-labelledby="global-rules-title" className="flex flex-col gap-4">
      <header className="flex items-center justify-between gap-3">
        <h2 id="global-rules-title" className="text-number text-text-primary">
          Global rules
        </h2>
        <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
          Edit
        </Button>
      </header>
      <div className="rounded-board bg-card grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-4">
        {describeGlobalRules(settings).map((rule) => (
          <RuleTile key={rule.key} rule={rule} />
        ))}
      </div>
      <Sheet open={editing} onOpenChange={setEditing}>
        <SheetContent>
          {editing ? (
            <GlobalRulesForm
              settings={settings}
              onSave={(next) => {
                setSettings(next);
                setEditing(false);
              }}
            />
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  );
}
