"use server";

import { updateTag } from "next/cache";
import type { TableName } from "./get-entry-count";

/**
 * Revalidates the cache for a specific table's entry count
 */
export async function revalidateEntryCount(tableName: TableName) {
  updateTag(`entry-count-${tableName}`);
}

/**
 * Revalidates the cache for metadata count
 */
export async function revalidateMetadataCount() {
  updateTag("metadata-count");
}

/**
 * Revalidates all admin dashboard counts
 */
export async function revalidateAllAdminCounts() {
  updateTag("admin-counts");
}
