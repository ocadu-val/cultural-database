"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpDown } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { updateSearchSettings } from "@/actions/admin/update-search-settings";
import { DATASET_FIELDS } from "./constants";
import { SaveButton } from "./save-button";

export function SortableAttributesCard({ initialValue }: { initialValue: string[] }) {
  const [sortable, setSortable] = useState<string[]>(initialValue);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "success" | "error">("idle");

  const toggle = (field: string) => {
    setSortable((prev) => (prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]));
  };

  const handleSave = async () => {
    setSaveState("saving");
    const result = await updateSearchSettings({ sortableAttributes: sortable });
    if (result.success) {
      setSaveState("success");
      toast.success("Sortable attributes saved");
      setTimeout(() => setSaveState("idle"), 2500);
    } else {
      setSaveState("error");
      toast.error(`Failed to save: ${result.error}`);
      setTimeout(() => setSaveState("idle"), 3000);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2.5">
          <ArrowUpDown className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
          <CardTitle className="text-base">Sortable Attributes</CardTitle>
        </div>
        <CardDescription className="text-xs">Fields that can be used for sorting search results. {sortable.length} selected.</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
          {DATASET_FIELDS.map((field) => {
            const checked = sortable.includes(field);
            return (
              <label key={field} className="flex items-center gap-2 cursor-pointer group py-0.5">
                <div
                  className={`h-4 w-4 rounded border shrink-0 flex items-center justify-center transition-colors pointer-events-none ${
                    checked
                      ? "bg-emerald-500 border-emerald-500 dark:bg-emerald-600 dark:border-emerald-600"
                      : "border-input bg-background group-hover:border-emerald-400"
                  }`}
                >
                  {checked && (
                    <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 12 12">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <input type="checkbox" checked={checked} onChange={() => toggle(field)} className="sr-only" aria-label={field} />
                <span className={`font-mono text-xs transition-colors ${checked ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                  {field}
                </span>
              </label>
            );
          })}
        </div>
      </CardContent>

      <CardFooter className="justify-between border-t pt-3">
        <button onClick={() => setSortable([])} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
          Clear all
        </button>
        <SaveButton state={saveState} onSaveAction={handleSave} />
      </CardFooter>
    </Card>
  );
}
