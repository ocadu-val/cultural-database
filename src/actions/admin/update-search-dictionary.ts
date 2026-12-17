"use server";

import { auth } from "@clerk/nextjs/server";
import { datasetsIndex, searchEngine } from "@/server/db/search";

export type UpdateDictionaryResult = { success: true; taskUid: number } | { success: false; error: string };

export async function updateSearchDictionary(dictionary: string[]): Promise<UpdateDictionaryResult> {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    return { success: false, error: "Unauthorized: Authentication required" };
  }

  try {
    const task = await datasetsIndex.updateDictionary(dictionary);
    await searchEngine.tasks.waitForTask(task.taskUid, { timeout: 30000 });
    return { success: true, taskUid: task.taskUid };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Error updating search dictionary:", error);
    return { success: false, error: message };
  }
}
