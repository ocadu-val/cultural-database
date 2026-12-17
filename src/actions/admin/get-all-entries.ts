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
import { asc, or, ilike, count, eq } from "drizzle-orm";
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

export async function getAllEntries(
  tableName: TableName,
  options?: {
    search?: string;
    page?: number;
    limit?: number;
  },
) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    const table = tableMap[tableName] as
      | typeof languageTable
      | typeof dataTypeTable
      | typeof themeTable
      | typeof indigenousCommunityTable
      | typeof domainTable
      | typeof locationTable
      | typeof dataFormatTable
      | typeof orgTypeTable;
    const { search, page = 1, limit = 20 } = options || {};

    // Calculate offset
    const offset = (page - 1) * limit;

    // Handle entity table with orgType join
    if (tableName === "entity") {
      const whereConditions = search
        ? or(ilike(entityTable.slug, `%${search}%`), ilike(entityTable.name, `%${search}%`), ilike(orgTypeTable.name, `%${search}%`))
        : undefined;

      // Get total count
      const totalCountResult = await db
        .select({ count: count() })
        .from(entityTable)
        .leftJoin(orgTypeTable, eq(entityTable.orgType, orgTypeTable.id))
        .where(whereConditions);
      const total = totalCountResult[0]?.count || 0;

      // Get paginated entries
      const entries = await db
        .select({
          id: entityTable.id,
          slug: entityTable.slug,
          name: entityTable.name,
          orgType: orgTypeTable.name,
          orgTypeId: entityTable.orgType,
        })
        .from(entityTable)
        .leftJoin(orgTypeTable, eq(entityTable.orgType, orgTypeTable.id))
        .where(whereConditions)
        .orderBy(asc(entityTable.id))
        .limit(limit)
        .offset(offset);

      return {
        entries,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    }

    // Handle contactUrl table with contactPoint join
    if (tableName === "contactUrl") {
      const whereConditions = search
        ? or(ilike(contactUrlTable.slug, `%${search}%`), ilike(contactUrlTable.url, `%${search}%`), ilike(contactPointTable.email, `%${search}%`))
        : undefined;

      // Get total count
      const totalCountResult = await db
        .select({ count: count() })
        .from(contactUrlTable)
        .leftJoin(contactPointTable, eq(contactUrlTable.contactId, contactPointTable.id))
        .where(whereConditions);
      const total = totalCountResult[0]?.count || 0;

      // Get paginated entries
      const entries = await db
        .select({
          id: contactUrlTable.id,
          slug: contactUrlTable.slug,
          url: contactUrlTable.url,
          contactId: contactUrlTable.contactId,
          contactEmail: contactPointTable.email,
          contactPhone: contactPointTable.phone,
        })
        .from(contactUrlTable)
        .leftJoin(contactPointTable, eq(contactUrlTable.contactId, contactPointTable.id))
        .where(whereConditions)
        .orderBy(asc(contactUrlTable.id))
        .limit(limit)
        .offset(offset);

      return {
        entries,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    }

    // Handle contactPoint table
    if (tableName === "contactPoint") {
      const whereConditions = search
        ? or(
            ilike(contactPointTable.slug, `%${search}%`),
            ilike(contactPointTable.name, `%${search}%`),
            ilike(contactPointTable.email, `%${search}%`),
            ilike(contactPointTable.phone, `%${search}%`),
            ilike(contactPointTable.type, `%${search}%`),
          )
        : undefined;

      // Get total count
      const totalCountResult = await db.select({ count: count() }).from(contactPointTable).where(whereConditions);
      const total = totalCountResult[0]?.count || 0;

      // Get paginated entries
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
        .where(whereConditions)
        .orderBy(asc(contactPointTable.id))
        .limit(limit)
        .offset(offset);

      return {
        entries,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    }

    // Default handling for other tables
    const whereConditions = search ? or(ilike(table.slug, `%${search}%`), ilike(table.name, `%${search}%`)) : undefined;

    // Get total count
    const totalCountResult = await db.select({ count: count() }).from(table).where(whereConditions);
    const total = totalCountResult[0]?.count || 0;

    // Get paginated entries
    const entries = await db
      .select({
        id: table.id,
        slug: table.slug,
        name: table.name,
      })
      .from(table)
      .where(whereConditions)
      .orderBy(asc(table.id))
      .limit(limit)
      .offset(offset);

    return {
      entries,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  } catch (error) {
    console.error(`Error fetching ${tableName}:`, error);
    throw new Error(`Failed to fetch ${tableName} entries`);
  }
}
