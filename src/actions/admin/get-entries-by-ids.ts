"use server";

import { db } from "@/server/db";
import {
  themeTable,
  indigenousCommunityTable,
  locationTable,
  languageTable,
  dataTypeTable,
  dataFormatTable,
  orgTypeTable,
  domainTable,
  entityTable,
  contactPointTable,
  contactUrlTable,
} from "@/server/db/schema";
import { inArray } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

type TableType =
  | "theme"
  | "indigenous_community"
  | "location"
  | "language"
  | "data_type"
  | "data_format"
  | "org_type"
  | "domain"
  | "entity"
  | "contact-point"
  | "contact-url";

const tableMap = {
  theme: themeTable,
  indigenous_community: indigenousCommunityTable,
  location: locationTable,
  language: languageTable,
  data_type: dataTypeTable,
  data_format: dataFormatTable,
  org_type: orgTypeTable,
  domain: domainTable,
  entity: entityTable,
  "contact-point": contactPointTable,
  "contact-url": contactUrlTable,
};

export async function getEntriesByIds(table: TableType, ids: number[]) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  if (ids.length === 0) {
    return [];
  }

  try {
    // Contact point table has different fields (email, phone, type) instead of name
    if (table === "contact-point") {
      const entries = await db
        .select({
          id: contactPointTable.id,
          slug: contactPointTable.slug,
          name: contactPointTable.name,
          email: contactPointTable.email,
          phone: contactPointTable.phone,
          type: contactPointTable.type,
        })
        .from(contactPointTable)
        .where(inArray(contactPointTable.id, ids));

      return entries;
    }

    // Contact URL table has different fields (contactId, url) instead of name
    if (table === "contact-url") {
      const entries = await db
        .select({
          id: contactUrlTable.id,
          slug: contactUrlTable.slug,
          contactId: contactUrlTable.contactId,
          url: contactUrlTable.url,
        })
        .from(contactUrlTable)
        .where(inArray(contactUrlTable.id, ids));

      return entries;
    }

    // Standard tables with name field
    const selectedTable = tableMap[table];
    const entries = await db
      .select({
        id: selectedTable.id,
        slug: selectedTable.slug,
        name: selectedTable.name,
      })
      .from(selectedTable)
      .where(inArray(selectedTable.id, ids));

    return entries;
  } catch (error) {
    console.error(`Error fetching ${table} entries:`, error);
    throw new Error(`Failed to fetch ${table} entries`);
  }
}
