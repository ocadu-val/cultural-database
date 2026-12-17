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
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import { revalidateAllAdminCounts } from "./revalidate-cache";
import { generateId, generateIdShort } from "@/lib/id";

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

type CreateDataMap = {
  language: { slug: string; name: string };
  dataType: { slug: string; name: string };
  theme: { slug: string; name: string };
  indigenousCommunity: { slug: string; name: string };
  domain: { slug: string; name: string };
  location: { slug: string; name: string };
  dataFormat: { slug: string; name: string };
  orgType: { slug: string; name: string };
  entity: { slug: string; name: string; orgType?: number | null };
  contactPoint: {
    slug: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    type: string;
  };
  contactUrl: { slug: string; contactId?: number | null; url: string };
};

export async function createEntry<T extends TableName>(tableName: T, data: CreateDataMap[T]) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    if (tableName === "entity") {
      const entityData = data as CreateDataMap["entity"];
      const slug = entityData.slug?.trim() || generateId();
      await db.insert(entityTable).values({
        slug,
        name: entityData.name.trim(),
        orgType: entityData.orgType || null,
      });
    } else if (tableName === "contactPoint") {
      const contactData = data as CreateDataMap["contactPoint"];
      const slug = contactData.slug?.trim() || generateIdShort();
      await db.insert(contactPointTable).values({
        slug,
        name: contactData.name.trim(),
        email: contactData.email?.trim() || null,
        phone: contactData.phone?.trim() || null,
        type: contactData.type.trim(),
      });
    } else if (tableName === "contactUrl") {
      const urlData = data as CreateDataMap["contactUrl"];
      const slug = urlData.slug?.trim() || generateIdShort();
      await db.insert(contactUrlTable).values({
        slug,
        contactId: urlData.contactId || null,
        url: urlData.url.trim(),
      });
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
      const standardData = data as { slug: string; name: string };
      const slug = standardData.slug?.trim() || generateIdShort();
      await db.insert(table).values({
        slug,
        name: standardData.name.trim(),
      });
    }

    // Revalidate the admin page
    const pathName = tableName.replace(/([A-Z])/g, "-$1").toLowerCase();
    revalidatePath(`/admin/${pathName}`);
    revalidateAllAdminCounts();

    return { success: true };
  } catch (error) {
    console.error(`Error creating ${tableName}:`, error);
    if (error instanceof Error) {
      if (error.message.includes("unique") || error.message.includes("duplicate")) {
        throw new Error("An entry with this slug or name already exists");
      }
    }
    throw new Error(`Failed to create ${tableName}`);
  }
}
