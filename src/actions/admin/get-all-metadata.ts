"use server";

import { db } from "@/server/db";
import { metadataTable, entityTable } from "@/server/db/schema";
import { asc, or, ilike, count, eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

export async function getAllMetadata(options?: { search?: string; page?: number; limit?: number }) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    const { search, page = 1, limit = 20 } = options || {};

    // Calculate offset
    const offset = (page - 1) * limit;

    const whereConditions = search
      ? or(
          ilike(metadataTable.slug, `%${search}%`),
          ilike(metadataTable.name, `%${search}%`),
          ilike(metadataTable.description, `%${search}%`),
          ilike(metadataTable.url, `%${search}%`),
        )
      : undefined;

    // Get total count
    const totalCountResult = await db.select({ count: count() }).from(metadataTable).where(whereConditions);
    const total = totalCountResult[0]?.count || 0;

    // Get paginated entries with owner entity join
    const entries = await db
      .select({
        id: metadataTable.id,
        slug: metadataTable.slug,
        name: metadataTable.name,
        provinceCode: metadataTable.provinceCode,
        accessType: metadataTable.accessType,
        ownerName: entityTable.name,
      })
      .from(metadataTable)
      .leftJoin(entityTable, eq(metadataTable.ownerId, entityTable.id))
      .where(whereConditions)
      .orderBy(asc(metadataTable.id))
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
    console.error("Error fetching metadata:", error);
    throw new Error("Failed to fetch metadata entries");
  }
}
