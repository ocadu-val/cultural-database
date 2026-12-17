"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ChevronDown, ChevronUp, Plus, Trophy, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { updateSearchSettings } from "@/actions/admin/update-search-settings";
import { STANDARD_RANKING_RULES } from "./constants";
import { moveUp, moveDown, removeItem } from "./helpers";
import { SaveButton, SectionDot } from "./save-button";

export function RankingRulesCard({ initialValue }: { initialValue: string[] }) {
  const [rankingRules, setRankingRules] = useState<string[]>(initialValue);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [selectKey, setSelectKey] = useState(0);
  const [customRule, setCustomRule] = useState("");

  const standardAvailable = STANDARD_RANKING_RULES.filter((r) => !rankingRules.includes(r));

  const handleAddStandard = (rule: string) => {
    if (rule && !rankingRules.includes(rule)) {
      setRankingRules((prev) => [...prev, rule]);
      setSelectKey((k) => k + 1);
    }
  };

  const handleAddCustom = () => {
    const trimmed = customRule.trim();
    if (trimmed && !rankingRules.includes(trimmed)) {
      setRankingRules((prev) => [...prev, trimmed]);
      setCustomRule("");
    }
  };

  const handleSave = async () => {
    setSaveState("saving");
    const result = await updateSearchSettings({ rankingRules });
    if (result.success) {
      setSaveState("success");
      toast.success("Ranking rules saved");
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
          <Trophy className="h-4 w-4 text-amber-500 dark:text-amber-400 shrink-0" />
          <CardTitle className="text-base">Ranking Rules</CardTitle>
        </div>
        <CardDescription className="text-xs">Order determines ranking priority. Rules are applied left to right.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        {rankingRules.length === 0 && (
          <p className="text-sm text-muted-foreground py-2 text-center border border-dashed rounded-md">No ranking rules configured</p>
        )}
        {rankingRules.map((rule, idx) => {
          const isBuiltIn = (STANDARD_RANKING_RULES as readonly string[]).includes(rule);
          return (
            <div key={`${rule}-${idx}`} className="flex items-center gap-2 rounded-md border bg-muted/30 px-3 py-2 group">
              <span className="text-muted-foreground text-xs w-4 text-right tabular-nums select-none">{idx + 1}</span>
              <SectionDot color="bg-amber-400 dark:bg-amber-500" />
              <span className="flex-1 font-mono text-sm">{rule}</span>
              {isBuiltIn && <span className="text-[10px] text-muted-foreground bg-muted border px-1.5 py-0.5 rounded font-medium leading-none">built-in</span>}
              <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="icon" variant="ghost" className="h-6 w-6" disabled={idx === 0} onClick={() => moveUp(setRankingRules, idx)}>
                  <ChevronUp className="h-3.5 w-3.5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  disabled={idx === rankingRules.length - 1}
                  onClick={() => moveDown(setRankingRules, idx)}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </Button>
                <Button size="icon" variant="ghost" className="h-6 w-6 hover:text-destructive" onClick={() => removeItem(setRankingRules, idx)}>
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          );
        })}

        {standardAvailable.length > 0 && (
          <Select
            key={selectKey}
            onValueChange={(value: string | null) => {
              if (!value) return;
              handleAddStandard(value);
            }}
          >
            <SelectTrigger size="sm" className="w-full font-mono mt-1">
              <SelectValue placeholder="Add built-in rule…" />
            </SelectTrigger>
            <SelectContent>
              {standardAvailable.map((r) => (
                <SelectItem key={r} value={r} className="font-mono text-xs">
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <div className="flex gap-2">
          <Input
            value={customRule}
            onChange={(e) => setCustomRule(e.target.value)}
            placeholder="Custom rule, e.g. attribute:asc"
            className="h-8 text-sm font-mono"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddCustom();
              }
            }}
          />
          <Button size="sm" variant="outline" onClick={handleAddCustom} disabled={!customRule.trim()} className="gap-1.5 shrink-0">
            <Plus className="h-3.5 w-3.5" />
            Custom
          </Button>
        </div>
      </CardContent>

      <CardFooter className="justify-end border-t pt-3">
        <SaveButton state={saveState} onSaveAction={handleSave} />
      </CardFooter>
    </Card>
  );
}
