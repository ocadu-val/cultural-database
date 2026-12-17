"use server";

import { datasetsIndex, searchEngine } from "@/server/db/search";
import { auth } from "@clerk/nextjs/server";
import type { SearchSettings } from "./get-search-settings";

export type UpdateSettingsResult = { success: true; taskUid: number } | { success: false; error: string };

export async function updateSearchSettings(partial: Partial<SearchSettings>): Promise<UpdateSettingsResult> {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    return { success: false, error: "Unauthorized: Authentication required" };
  }

  try {
    const task = await datasetsIndex.updateSettings(partial);
    await searchEngine.tasks.waitForTask(task.taskUid, { timeout: 30000 });

    return { success: true, taskUid: task.taskUid };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Error updating search settings:", error);
    return { success: false, error: message };
  }
}
