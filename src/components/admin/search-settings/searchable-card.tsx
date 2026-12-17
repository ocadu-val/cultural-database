"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { updateSearchSettings } from "@/actions/admin/update-search-settings";
import { DATASET_FIELDS } from "./constants";
import { moveUp, moveDown, removeItem } from "./helpers";
import { SaveButton, SectionDot } from "./save-button";

export function SearchableAttributesCard({ initialValue }: { initialValue: string[] }) {
  const [searchable, setSearchable] = useState<string[]>(initialValue);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [selectKey, setSelectKey] = useState(0);

  const available = DATASET_FIELDS.filter((f) => !searchable.includes(f));

  const handleAdd = (field: string) => {
    if (field && !searchable.includes(field)) {
      setSearchable((prev) => [...prev, field]);
      setSelectKey((k) => k + 1);
    }
  };

  const handleSave = async () => {
    setSaveState("saving");
    const result = await updateSearchSettings({ searchableAttributes: searchable });
    if (result.success) {
      setSaveState("success");
      toast.success("Searchable attributes saved");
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
          <Search className="h-4 w-4 text-blue-500 dark:text-blue-400 shrink-0" />
          <CardTitle className="text-base">Searchable Attributes</CardTitle>
        </div>
        <CardDescription className="text-xs">Order determines search priority — first attribute is weighted highest.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        {searchable.length === 0 && (
          <p className="text-sm text-muted-foreground py-2 text-center border border-dashed rounded-md">No searchable attributes configured</p>
        )}
        {searchable.map((field, idx) => (
          <div key={field} className="flex items-center gap-2 rounded-md border bg-muted/30 px-3 py-2 group">
            <span className="text-muted-foreground text-xs w-4 text-right tabular-nums select-none">{idx + 1}</span>
            <SectionDot color="bg-blue-400 dark:bg-blue-500" />
            <span className="flex-1 font-mono text-sm">{field}</span>
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button size="icon" variant="ghost" className="h-6 w-6" disabled={idx === 0} onClick={() => moveUp(setSearchable, idx)}>
                <ChevronUp className="h-3.5 w-3.5" />
              </Button>
              <Button size="icon" variant="ghost" className="h-6 w-6" disabled={idx === searchable.length - 1} onClick={() => moveDown(setSearchable, idx)}>
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
              <Button size="icon" variant="ghost" className="h-6 w-6 hover:text-destructive" onClick={() => removeItem(setSearchable, idx)}>
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}

        {available.length > 0 && (
          <Select
            key={selectKey}
            onValueChange={(value: string | null) => {
              if (!value) return;
              handleAdd(value);
            }}
          >
            <SelectTrigger size="sm" className="w-full font-mono mt-1">
              <SelectValue placeholder="Add field…" />
            </SelectTrigger>
            <SelectContent>
              {available.map((f) => (
                <SelectItem key={f} value={f} className="font-mono text-xs">
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </CardContent>

      <CardFooter className="justify-end border-t pt-3">
        <SaveButton state={saveState} onSaveAction={handleSave} />
      </CardFooter>
    </Card>
  );
}
