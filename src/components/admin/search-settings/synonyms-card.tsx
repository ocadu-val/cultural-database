"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Repeat2, Tags, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getSearchSynonyms } from "@/actions/admin/get-search-synonyms";
import { updateSearchSynonyms } from "@/actions/admin/update-search-synonyms";
import { SaveButton } from "./save-button";
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputList } from "@/components/ui/tags-input";

function normalizeSynonyms(input: Record<string, string[]>): Record<string, string[]> {
  const normalized: Record<string, string[]> = {};

  for (const [rawWord, rawSynonyms] of Object.entries(input)) {
    const word = rawWord.trim().toLowerCase();
    if (!word || !Array.isArray(rawSynonyms)) continue;

    const uniqueSynonyms = Array.from(new Set(rawSynonyms.map((s) => s.trim().toLowerCase()).filter(Boolean)));

    if (uniqueSynonyms.length > 0) {
      normalized[word] = uniqueSynonyms;
    }
  }

  return normalized;
}

export function SynonymsCard() {
  const queryClient = useQueryClient();
  const synonymsQueryKey = ["search-settings", "synonyms"] as const;

  // New entry form
  const [wordInput, setWordInput] = useState("");
  const [newSyns, setNewSyns] = useState<string[]>([]);

  // Inline edit
  const [editingWord, setEditingWord] = useState<string | null>(null);
  const [editSyns, setEditSyns] = useState<string[]>([]);

  // Bulk selection
  const [selectedWords, setSelectedWords] = useState<Set<string>>(new Set());
  const [bulkSynInput, setBulkSynInput] = useState("");

  const synonymsQuery = useQuery({
    queryKey: synonymsQueryKey,
    queryFn: getSearchSynonyms,
    refetchOnWindowFocus: false,
  });

  const saveMutation = useMutation({
    mutationFn: async (payload: Record<string, string[]>) => {
      const result = await updateSearchSynonyms(payload);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result;
    },
  });

  const saveState = saveMutation.isPending ? "saving" : "idle";

  const synonyms = useMemo(() => normalizeSynonyms(synonymsQuery.data ?? {}), [synonymsQuery.data]);

  const setSynonyms = (updater: (prev: Record<string, string[]>) => Record<string, string[]>) => {
    queryClient.setQueryData<Record<string, string[]>>(synonymsQueryKey, (prev = {}) => {
      const next = updater(normalizeSynonyms(prev));
      return normalizeSynonyms(next);
    });
  };

  const entries = Object.entries(synonyms).sort(([a], [b]) => a.localeCompare(b));

  const handleAdd = () => {
    const word = wordInput.trim().toLowerCase();
    const normalizedSynonyms = Array.from(new Set(newSyns.map((s) => s.trim().toLowerCase()).filter(Boolean)));

    if (!word || normalizedSynonyms.length === 0) return;
    setSynonyms((prev) => ({ ...prev, [word]: normalizedSynonyms }));
    setWordInput("");
    setNewSyns([]);
  };

  const handleRemove = (word: string) => {
    setSynonyms((prev) => {
      const next = { ...prev };
      delete next[word];
      return next;
    });
    if (editingWord === word) setEditingWord(null);
    setSelectedWords((prev) => {
      const next = new Set(prev);
      next.delete(word);
      return next;
    });
  };

  const handleEditStart = (word: string) => {
    setEditingWord(word);
    setEditSyns(synonyms[word] ?? []);
  };

  const handleEditSave = (word: string) => {
    const normalizedSynonyms = Array.from(new Set(editSyns.map((s) => s.trim().toLowerCase()).filter(Boolean)));

    if (normalizedSynonyms.length > 0) {
      setSynonyms((prev) => ({ ...prev, [word]: normalizedSynonyms }));
    }
    setEditingWord(null);
  };

  const toggleSelect = (word: string) => {
    setSelectedWords((prev) => {
      const next = new Set(prev);
      if (next.has(word)) next.delete(word);
      else next.add(word);
      return next;
    });
  };

  const handleBulkAdd = () => {
    const synonym = bulkSynInput.trim().toLowerCase();
    if (!synonym || selectedWords.size === 0) return;

    setSynonyms((prev) => {
      const next = { ...prev };
      for (const word of selectedWords) {
        const existing = new Set(next[word] ?? []);
        existing.add(synonym);
        next[word] = [...existing];
      }
      return next;
    });
    setBulkSynInput("");
    setSelectedWords(new Set());
  };

  const handleSave = async () => {
    const normalizedSynonyms = normalizeSynonyms(synonyms);
    console.log("called with", normalizedSynonyms.test);
    await saveMutation.mutateAsync(normalizedSynonyms, {
      onSuccess: () => {
        queryClient.setQueryData(synonymsQueryKey, normalizedSynonyms);
        toast.success("Synonyms saved");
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
          <Repeat2 className="h-4 w-4 text-teal-500 dark:text-teal-400 shrink-0" />
          <CardTitle className="text-base">Synonyms</CardTitle>
        </div>
        <CardDescription className="text-xs">
          Map words to their synonyms. Searches for one word will also match its synonyms.{" "}
          {entries.length > 0 && (
            <span className="font-medium">
              {entries.length} {entries.length === 1 ? "entry" : "entries"} configured.
            </span>
          )}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        {synonymsQuery.isLoading && entries.length === 0 && (
          <p className="text-sm text-muted-foreground py-2 text-center border border-dashed rounded-md">Loading synonyms…</p>
        )}

        {synonymsQuery.isError && (
          <p className="text-sm text-destructive py-2 text-center border border-dashed rounded-md">Failed to load synonyms. Try refreshing the page.</p>
        )}

        {/* Bulk add panel */}
        {selectedWords.size > 0 && (
          <div className="rounded-md border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-3 space-y-2">
            <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-300 font-medium">
              <Tags className="h-3.5 w-3.5" />
              Add synonyms to {selectedWords.size} selected {selectedWords.size === 1 ? "row" : "rows"}
            </div>
            <div className="flex gap-2 items-start">
              <Input
                value={bulkSynInput}
                onChange={(e) => setBulkSynInput(e.target.value)}
                placeholder="Type one synonym to add to all selected rows…"
                className="h-8 text-sm font-mono flex-1 mt-1"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleBulkAdd();
                  }
                }}
              />
              <Button size="sm" onClick={handleBulkAdd} disabled={!bulkSynInput.trim()} className="shrink-0 mt-1">
                Apply
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setSelectedWords(new Set())} className="shrink-0 mt-1">
                Deselect
              </Button>
            </div>
          </div>
        )}

        {entries.length === 0 && <p className="text-sm text-muted-foreground py-2 text-center border border-dashed rounded-md">No synonyms configured</p>}

        {entries.map(([word, syns]) => (
          <div key={word} className="rounded-md border bg-muted/30 overflow-hidden">
            {editingWord === word ? (
              <div className="px-3 py-2 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-medium text-teal-600 dark:text-teal-400 min-w-20">{word}</span>
                  <span className="text-muted-foreground text-xs">→</span>
                </div>
                <div className="flex gap-2 items-start">
                  <TagsInput value={editSyns} onValueChange={setEditSyns} className="flex-1 w-auto min-w-0">
                    <TagsInputList>
                      {editSyns.map((s, i) => (
                        <TagsInputItem key={`${s}-${i}`} value={s}>
                          {s}
                        </TagsInputItem>
                      ))}
                      <TagsInputInput placeholder="Add synonym, press Enter…" autoFocus />
                    </TagsInputList>
                  </TagsInput>
                  <Button size="sm" onClick={() => handleEditSave(word)} className="shrink-0">
                    Save
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditingWord(null)} className="shrink-0">
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2 px-3 py-2 group">
                <div className="flex items-center pt-1 shrink-0">
                  <input
                    type="checkbox"
                    checked={selectedWords.has(word)}
                    onChange={() => toggleSelect(word)}
                    className="h-3.5 w-3.5 rounded border-border accent-teal-600 cursor-pointer"
                    aria-label={`Select ${word}`}
                  />
                </div>
                <span className="font-mono text-sm font-medium text-teal-600 dark:text-teal-400 min-w-20 pt-0.5 shrink-0">{word}</span>
                <span className="text-muted-foreground text-xs pt-1 shrink-0">→</span>
                <div className="flex flex-wrap gap-1 flex-1">
                  {syns.map((s, i) => (
                    <span
                      key={`${s}-${i}`}
                      className="inline-block bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200 text-xs px-2 py-0.5 rounded font-mono"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <Button size="sm" variant="ghost" className="h-6 px-2 text-xs" onClick={() => handleEditStart(word)}>
                    Edit
                  </Button>
                  <Button size="icon" variant="ghost" className="h-6 w-6 hover:text-destructive" onClick={() => handleRemove(word)}>
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Add new entry form */}
        <div className="flex gap-2 pt-1 items-start">
          <Input
            value={wordInput}
            onChange={(e) => setWordInput(e.target.value)}
            placeholder="word"
            className="h-8 text-sm font-mono w-32 shrink-0 mt-1"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAdd();
              }
            }}
          />
          <span className="text-muted-foreground text-sm shrink-0 mt-2.5">→</span>
          <TagsInput value={newSyns} onValueChange={setNewSyns} className="flex-1 w-auto min-w-0">
            <TagsInputList>
              {newSyns.map((s, i) => (
                <TagsInputItem key={`${s}-${i}`} value={s}>
                  {s}
                </TagsInputItem>
              ))}
              <TagsInputInput placeholder="Add synonym, press Enter…" />
            </TagsInputList>
          </TagsInput>
          <Button size="sm" variant="outline" onClick={handleAdd} disabled={!wordInput.trim() || newSyns.length === 0} className="gap-1.5 shrink-0 mt-1">
            <Plus className="h-3.5 w-3.5" />
            Add
          </Button>
        </div>
      </CardContent>

      <CardFooter className="justify-between border-t pt-3">
        {entries.length > 0 ? (
          <button onClick={() => setSynonyms(() => ({}))} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            Clear all ({entries.length})
          </button>
        ) : (
          <span />
        )}
        <SaveButton state={saveState} onSaveAction={() => void handleSave()} />
      </CardFooter>
    </Card>
  );
}
