"use server";

import { datasetsIndex } from "@/server/db/search";
import { auth } from "@clerk/nextjs/server";
import type { Settings } from "meilisearch";

export type SearchSettings = Pick<
  Settings,
  "searchableAttributes" | "filterableAttributes" | "sortableAttributes" | "rankingRules" | "stopWords" | "typoTolerance" | "synonyms" | "dictionary"
>;

export async function getSearchSettings(): Promise<SearchSettings> {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    const settings = await datasetsIndex.getSettings();

    // filterableAttributes can contain GranularFilterableAttribute objects — keep only plain strings
    const rawFilterable = settings.filterableAttributes ?? [];
    const filterableAttributes = rawFilterable.filter((a): a is string => typeof a === "string");

    return {
      searchableAttributes: settings.searchableAttributes ?? [],
      filterableAttributes,
      sortableAttributes: settings.sortableAttributes ?? [],
      rankingRules: settings.rankingRules ?? [],
      stopWords: settings.stopWords ?? [],
      synonyms: settings.synonyms ?? {},
      dictionary: settings.dictionary ?? [],
      typoTolerance: settings.typoTolerance ?? {
        enabled: true,
        minWordSizeForTypos: { oneTypo: 5, twoTypos: 9 },
      },
    };
  } catch (error) {
    console.error("Error fetching search settings:", error);
    throw new Error("Failed to fetch Meilisearch settings");
  }
}
