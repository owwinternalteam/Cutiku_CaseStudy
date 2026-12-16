import { Button } from "@/components/ui/button";
import type { GlobalRule } from "../types";
import { RuleTile } from "./rule-tile";

/** Bagian "Global rules": aturan yang berlaku untuk semua jenis cuti. */
export function GlobalRules({ rules }: { rules: GlobalRule[] }) {
  return (
    <section aria-labelledby="global-rules-title" className="flex flex-col gap-4">
      <header className="flex items-center justify-between gap-3">
        <h2 id="global-rules-title" className="text-number text-text-primary">
          Global rules
        </h2>
        <Button variant="outline" size="sm">
          Edit
        </Button>
      </header>
      <div className="rounded-board bg-card grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-4">
        {rules.map((rule) => (
          <RuleTile key={rule.key} rule={rule} />
        ))}
      </div>
    </section>
  );
}
