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

type UpdateDataMap = {
  language: { name: string };
  dataType: { name: string };
  theme: { name: string };
  indigenousCommunity: { name: string };
  domain: { name: string };
  location: { name: string };
  dataFormat: { name: string };
  orgType: { name: string };
  entity: { name: string; orgType?: number | null };
  contactPoint: { name: string; email?: string | null; phone?: string | null; type: string };
  contactUrl: { contactId?: number | null; url: string };
};

export async function updateEntry<T extends TableName>(tableName: T, id: number, data: UpdateDataMap[T]) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    if (tableName === "entity") {
      const entityData = data as UpdateDataMap["entity"];
      await db
        .update(entityTable)
        .set({
          name: entityData.name.trim(),
          orgType: entityData.orgType !== undefined ? entityData.orgType : undefined,
        })
        .where(eq(entityTable.id, id));
    } else if (tableName === "contactPoint") {
      const contactData = data as UpdateDataMap["contactPoint"];
      await db
        .update(contactPointTable)
        .set({
          name: contactData.name.trim(),
          email: contactData.email !== undefined ? contactData.email?.trim() || null : undefined,
          phone: contactData.phone !== undefined ? contactData.phone?.trim() || null : undefined,
          type: contactData.type.trim(),
        })
        .where(eq(contactPointTable.id, id));
    } else if (tableName === "contactUrl") {
      const urlData = data as UpdateDataMap["contactUrl"];
      await db
        .update(contactUrlTable)
        .set({
          url: urlData.url.trim(),
          contactId: urlData.contactId !== undefined ? urlData.contactId : undefined,
        })
        .where(eq(contactUrlTable.id, id));
    } else {
      const table = tableMap[tableName] as
        | typeof languageTable
        | typeof dataTypeTable
        | typeof themeTable
        | typeof indigenousCommunityTable
        | typeof domainTable
        | typeof locationTable
        | typeof dataFormatTable
        | typeof orgTypeTable;
      const standardData = data as { name: string };
      await db
        .update(table)
        .set({
          name: standardData.name.trim(),
        })
        .where(eq(table.id, id));
    }

    // Revalidate the admin page
    const pathName = tableName.replace(/([A-Z])/g, "-$1").toLowerCase();
    revalidatePath(`/admin/${pathName}`);

    return { success: true };
  } catch (error) {
    console.error(`Error updating ${tableName}:`, error);
    if (error instanceof Error) {
      if (error.message.includes("unique") || error.message.includes("duplicate")) {
        throw new Error("An entry with this name already exists");
      }
    }
    throw new Error(`Failed to update ${tableName}`);
  }
}
