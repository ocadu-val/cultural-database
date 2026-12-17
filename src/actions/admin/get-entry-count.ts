"use server";

import { db } from "@/server/db";
import {
  languageTable,
  dataTypeTable,
  themeTable,
  indigenousCommunityTable,
  domainTable,
  locationTable,
  dataFormatTable,
  orgTypeTable,
  entityTable,
  contactPointTable,
  contactUrlTable,
} from "@/server/db/schema";
import { count } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import { unstable_cache } from "next/cache";

const tableMap = {
  language: languageTable,
  dataType: dataTypeTable,
  theme: themeTable,
  indigenousCommunity: indigenousCommunityTable,
  domain: domainTable,
  location: locationTable,
  dataFormat: dataFormatTable,
  orgType: orgTypeTable,
  entity: entityTable,
  contactPoint: contactPointTable,
  contactUrl: contactUrlTable,
} as const;

export type TableName = keyof typeof tableMap;

async function getEntryCountUncached(tableName: TableName) {
  try {
    const table = tableMap[tableName];
    const result = await db.select({ count: count() }).from(table);
    return result[0]?.count ?? 0;
  } catch (error) {
    console.error(`Error counting ${tableName}:`, error);
    throw new Error(`Failed to count ${tableName} entries`);
  }
}

const getCachedCount = unstable_cache(async (tableName: TableName) => getEntryCountUncached(tableName), [], {
  revalidate: 3600,
  tags: ["admin-counts"],
});

export async function getEntryCount(tableName: TableName) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  return getCachedCount(tableName);
}
