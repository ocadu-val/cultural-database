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
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import { revalidateAllAdminCounts } from "./revalidate-cache";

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

export async function deleteEntry(tableName: TableName, id: number) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    const table = tableMap[tableName];

    await db.delete(table).where(eq(table.id, id));

    // Revalidate the admin page
    const pathName = tableName.replace(/([A-Z])/g, "-$1").toLowerCase();
    revalidatePath(`/admin/${pathName}`);
    revalidateAllAdminCounts();

    return { success: true };
  } catch (error) {
    console.error(`Error deleting ${tableName}:`, error);
    if (error instanceof Error) {
      if (error.message.includes("foreign key") || error.message.includes("constraint")) {
        throw new Error("Cannot delete: this entry is being used by other records");
      }
    }
    throw new Error(`Failed to delete ${tableName}`);
  }
}
