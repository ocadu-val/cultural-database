"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { BookOpen, Plus, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getSearchDictionary } from "@/actions/admin/get-search-dictionary";
import { updateSearchDictionary } from "@/actions/admin/update-search-dictionary";
import { SaveButton } from "./save-button";

function normalizeDictionary(input: string[]): string[] {
  return Array.from(new Set(input.map((w) => w.trim().toLowerCase()).filter(Boolean))).sort();
}

export function DictionaryCard() {
  const queryClient = useQueryClient();
  const dictionaryQueryKey = ["search-settings", "dictionary"] as const;

  const [input, setInput] = useState("");

  const dictionaryQuery = useQuery({
    queryKey: dictionaryQueryKey,
    queryFn: getSearchDictionary,
    refetchOnWindowFocus: false,
  });

  const saveMutation = useMutation({
    mutationFn: async (payload: string[]) => {
      const result = await updateSearchDictionary(payload);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result;
    },
  });

  const saveState = saveMutation.isPending ? "saving" : "idle";

  const words = normalizeDictionary(dictionaryQuery.data ?? []);

  const setWords = (updater: (prev: string[]) => string[]) => {
    queryClient.setQueryData<string[]>(dictionaryQueryKey, (prev = []) =>
      normalizeDictionary(updater(normalizeDictionary(prev))),
    );
  };

  const addWord = (raw: string) => {
    const word = raw.trim().toLowerCase();
    if (word && !words.includes(word)) {
      setWords((prev) => [...prev, word]);
    }
    setInput("");
  };

  const removeWord = (word: string) => {
    setWords((prev) => prev.filter((w) => w !== word));
  };

  const handleSave = async () => {
    const normalized = normalizeDictionary(words);
    await saveMutation.mutateAsync(normalized, {
      onSuccess: () => {
        queryClient.setQueryData(dictionaryQueryKey, normalized);
        toast.success("Dictionary saved");
      },
      onError: (error) => {
        const message = error instanceof Error ? error.message : "Unknown error occurred";
        toast.error(`Failed to save: ${message}`);
      },
    });
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-4 w-4 text-indigo-500 dark:text-indigo-400 shrink-0" />
          <CardTitle className="text-base">Dictionary</CardTitle>
        </div>
        <CardDescription className="text-xs">
          Custom words for the Meilisearch dictionary. Add words that should be recognized as single tokens during
          indexing (e.g. compound words, technical terms).{" "}
          {words.length > 0 && (
            <span className="font-medium">
              {words.length} {words.length === 1 ? "word" : "words"} configured.
            </span>
          )}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        {dictionaryQuery.isLoading && words.length === 0 && (
          <p className="text-sm text-muted-foreground py-2 text-center border border-dashed rounded-md">
            Loading dictionary…
          </p>
        )}

        {dictionaryQuery.isError && (
          <p className="text-sm text-destructive py-2 text-center border border-dashed rounded-md">
            Failed to load dictionary. Try refreshing the page.
          </p>
        )}

        <div className="flex flex-wrap gap-1.5 min-h-8">
          {!dictionaryQuery.isLoading && words.length === 0 && (
            <span className="text-sm text-muted-foreground self-center">No dictionary words configured</span>
          )}
          {words.map((word) => (
            <span
              key={word}
              className="inline-flex items-center gap-1 bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200 text-xs px-2 py-1 rounded-md font-mono"
            >
              {word}
              <button
                onClick={() => removeWord(word)}
                className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors ml-0.5"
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
            className="h-8 text-sm font-mono"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addWord(input);
              }
            }}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => addWord(input)}
            disabled={!input.trim()}
            className="gap-1.5 shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </Button>
        </div>
      </CardContent>

      <CardFooter className="justify-between border-t pt-3">
        {words.length > 0 ? (
          <button
            onClick={() => setWords(() => [])}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Clear all ({words.length})
          </button>
        ) : (
          <span />
        )}
        <SaveButton state={saveState} onSaveAction={() => void handleSave()} />
      </CardFooter>
    </Card>
  );
}
