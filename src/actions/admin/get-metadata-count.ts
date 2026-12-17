"use server";

import { db } from "@/server/db";
import { metadataTable } from "@/server/db/schema";
import { count } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import { unstable_cache } from "next/cache";

async function getMetadataCountUncached() {
  try {
    const result = await db.select({ count: count() }).from(metadataTable);
    return result[0]?.count ?? 0;
  } catch (error) {
    console.error("Error counting metadata:", error);
    throw new Error("Failed to count metadata entries");
  }
}

export async function getMetadataCount() {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  const getCachedCount = unstable_cache(async () => getMetadataCountUncached(), ["metadata-count"], {
    revalidate: 3600,
    tags: ["metadata-count", "admin-counts"],
  });

  return getCachedCount();
}
