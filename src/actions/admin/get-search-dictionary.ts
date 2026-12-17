"use server";

import { auth } from "@clerk/nextjs/server";
import { datasetsIndex } from "@/server/db/search";

export async function getSearchDictionary(): Promise<string[]> {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    const dictionary = await datasetsIndex.getDictionary();
    return dictionary;
  } catch (error) {
    console.error("Error fetching search dictionary:", error);
    throw new Error("Failed to fetch search dictionary");
  }
}
