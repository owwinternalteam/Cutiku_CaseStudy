"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { toast } from "@/lib/toast";
import { describeGlobalRules } from "../global-rules";
import type { GlobalSettings } from "../types";
import { GlobalRulesForm } from "./global-rules-form";
import { RuleTile } from "./rule-tile";

/** Bagian "Global rules": tile aturan umum dan drawer untuk mengubahnya. */
type GlobalRulesProps = {
  settings: GlobalSettings;
  onChange: (settings: GlobalSettings) => void;
};

export function GlobalRules({ settings, onChange }: GlobalRulesProps) {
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
        <SheetContent hideClose className="gap-0 overflow-hidden p-0">
          {editing ? (
            <GlobalRulesForm
              settings={settings}
              onSave={(next) => {
                onChange(next);
                toast.success("Global rules updated.");
                setEditing(false);
              }}
            />
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  );
}
