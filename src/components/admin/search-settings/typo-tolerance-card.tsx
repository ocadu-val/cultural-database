"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { updateSearchSettings } from "@/actions/admin/update-search-settings";
import { SaveButton } from "./save-button";
import type { TypoFormState } from "./types";

export function TypoToleranceCard({ initialValue }: { initialValue: TypoFormState }) {
  const [typo, setTypo] = useState<TypoFormState>(initialValue);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "success" | "error">("idle");

  const handleSave = async () => {
    setSaveState("saving");
    const result = await updateSearchSettings({
      typoTolerance: {
        enabled: typo.enabled,
        minWordSizeForTypos: { oneTypo: typo.oneTypo, twoTypos: typo.twoTypos },
      },
    });
    if (result.success) {
      setSaveState("success");
      toast.success("Typo tolerance saved");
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
          <Zap className="h-4 w-4 text-orange-500 dark:text-orange-400 shrink-0" />
          <CardTitle className="text-base">Typo Tolerance</CardTitle>
        </div>
        <CardDescription className="text-xs">Configure how lenient the search engine is with spelling mistakes.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Enable Typo Tolerance</p>
            <p className="text-xs text-muted-foreground mt-0.5">Allow results for words with spelling mistakes</p>
          </div>
          <button
            role="switch"
            aria-checked={typo.enabled}
            onClick={() => setTypo((prev) => ({ ...prev, enabled: !prev.enabled }))}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              typo.enabled ? "bg-orange-500 dark:bg-orange-600" : "bg-input"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-150 ${
                typo.enabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {typo.enabled && (
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Min length for 1 typo</label>
              <Input
                type="number"
                min={1}
                max={20}
                value={typo.oneTypo}
                onChange={(e) => setTypo((prev) => ({ ...prev, oneTypo: parseInt(e.target.value) || 5 }))}
                className="h-8 text-sm"
              />
              <p className="text-xs text-muted-foreground">Default: 5 characters</p>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Min length for 2 typos</label>
              <Input
                type="number"
                min={1}
                max={20}
                value={typo.twoTypos}
                onChange={(e) => setTypo((prev) => ({ ...prev, twoTypos: parseInt(e.target.value) || 9 }))}
                className="h-8 text-sm"
              />
              <p className="text-xs text-muted-foreground">Default: 9 characters</p>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="justify-end border-t pt-3">
        <SaveButton state={saveState} onSaveAction={handleSave} />
      </CardFooter>
    </Card>
  );
}
