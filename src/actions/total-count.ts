"use server";

import { db } from "@/server/db";
import { metadataTable, entityTable, orgTypeTable } from "@/server/db/schema";
import { eq, ilike, count, and, inArray } from "drizzle-orm";

export async function getTotalCount(q?: string | null, province?: string[], orgType?: string | null) {
  const res = await db
    .select({
      count: count(metadataTable.id),
    })
    .from(metadataTable)
    .innerJoin(entityTable, eq(metadataTable.sponsorId, entityTable.id))
    .leftJoin(orgTypeTable, eq(orgTypeTable.id, entityTable.orgType))
    .where(
      and(
        q ? ilike(metadataTable.name, `%${q}%`) : undefined,
        province && province.length > 0 ? inArray(metadataTable.provinceCode, province) : undefined,
        orgType !== null && orgType !== undefined ? eq(entityTable.slug, orgType) : undefined,
      ),
    );

  return res[0]?.count || 0;
}
