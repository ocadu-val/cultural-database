import type { Dispatch, SetStateAction } from "react";
import type { SearchSettings } from "@/actions/admin/get-search-settings";
import type { TypoFormState } from "./types";

export function moveUp<T>(setter: Dispatch<SetStateAction<T[]>>, idx: number) {
  setter((prev) => {
    if (idx === 0) return prev;
    const next = [...prev];
    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
    return next;
  });
}

export function moveDown<T>(setter: Dispatch<SetStateAction<T[]>>, idx: number) {
  setter((prev) => {
    if (idx === prev.length - 1) return prev;
    const next = [...prev];
    [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
    return next;
  });
}

export function removeItem<T>(setter: Dispatch<SetStateAction<T[]>>, idx: number) {
  setter((prev) => prev.filter((_, i) => i !== idx));
}

export function normalizeInitialSettings(settings: SearchSettings): {
  searchable: string[];
  filterable: string[];
  sortable: string[];
  rankingRules: string[];
  stopWords: string[];
  synonyms: Record<string, string[]>;
  dictionary: string[];
  typo: TypoFormState;
} {
  const filterable = (settings.filterableAttributes ?? []).filter((a): a is string => typeof a === "string");

  const typoRaw = settings.typoTolerance;
  const typo: TypoFormState = {
    enabled: typoRaw?.enabled !== false,
    oneTypo: typoRaw?.minWordSizeForTypos?.oneTypo ?? 5,
    twoTypos: typoRaw?.minWordSizeForTypos?.twoTypos ?? 9,
  };

  return {
    searchable: (settings.searchableAttributes ?? []).filter((a): a is string => typeof a === "string"),
    filterable,
    sortable: (settings.sortableAttributes ?? []).filter((a): a is string => typeof a === "string"),
    rankingRules: (settings.rankingRules ?? []).filter((a): a is string => typeof a === "string"),
    stopWords: (settings.stopWords ?? []).filter((a): a is string => typeof a === "string"),
    synonyms: settings.synonyms ?? {},
    dictionary: (settings.dictionary ?? []).filter((a): a is string => typeof a === "string"),
    typo,
  };
}
