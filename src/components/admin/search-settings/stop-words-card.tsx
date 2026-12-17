"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Ban, Plus, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { updateSearchSettings } from "@/actions/admin/update-search-settings";
import { SaveButton } from "./save-button";

export function StopWordsCard({ initialValue }: { initialValue: string[] }) {
  const [stopWords, setStopWords] = useState<string[]>(initialValue);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [input, setInput] = useState("");

  const addWord = (raw: string) => {
    const word = raw.trim().toLowerCase();
    if (word && !stopWords.includes(word)) {
      setStopWords((prev) => [...prev, word]);
    }
    setInput("");
  };

  const handleSave = async () => {
    setSaveState("saving");
    const result = await updateSearchSettings({ stopWords });
    if (result.success) {
      setSaveState("success");
      toast.success("Stop words saved");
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
          <Ban className="h-4 w-4 text-rose-500 dark:text-rose-400 shrink-0" />
          <CardTitle className="text-base">Stop Words</CardTitle>
        </div>
        <CardDescription className="text-xs">Words to ignore during indexing and search. Common examples: the, a, an, is.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-1.5 min-h-8">
          {stopWords.length === 0 && <span className="text-sm text-muted-foreground self-center">No stop words configured</span>}
          {stopWords.map((word) => (
            <span
              key={word}
              className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 text-xs px-2 py-1 rounded-md font-mono"
            >
              {word}
              <button
                onClick={() => setStopWords((prev) => prev.filter((w) => w !== word))}
                className="hover:text-rose-600 dark:hover:text-rose-300 transition-colors ml-0.5"
                aria-label={`Remove ${word}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a word, then press Enter or comma"
            className="h-8 text-sm"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addWord(input);
              }
            }}
          />
          <Button size="sm" variant="outline" onClick={() => addWord(input)} disabled={!input.trim()} className="gap-1.5 shrink-0">
            <Plus className="h-3.5 w-3.5" />
            Add
          </Button>
        </div>
      </CardContent>

      <CardFooter className="justify-between border-t pt-3">
        {stopWords.length > 0 ? (
          <button onClick={() => setStopWords([])} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            Clear all ({stopWords.length})
          </button>
        ) : (
          <span />
        )}
        <SaveButton state={saveState} onSaveAction={handleSave} />
      </CardFooter>
    </Card>
  );
}
