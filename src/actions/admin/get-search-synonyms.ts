"use server";

import { auth } from "@clerk/nextjs/server";
import { datasetsIndex } from "@/server/db/search";

export async function getSearchSynonyms(): Promise<Record<string, string[]>> {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    const synonyms = await datasetsIndex.getSynonyms();
    return synonyms ?? {};
  } catch (error) {
    console.error("Error fetching search synonyms:", error);
    throw new Error("Failed to fetch search synonyms");
  }
}
