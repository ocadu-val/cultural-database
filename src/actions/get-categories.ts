"use server";

import { db } from "@/server/db";
import { domainTable } from "@/server/db/schema";
import { isNotNull, ilike, or, and, inArray } from "drizzle-orm";

export async function getCategories(search?: string) {
  const conditions = [isNotNull(domainTable.name)];

  if (search && search.trim() !== "") {
    conditions.push(or(ilike(domainTable.name, `%${search}%`), ilike(domainTable.slug, `%${search}%`))!);
  }

  const res = await db
    .selectDistinct({
      id: domainTable.slug,
      label: domainTable.name,
    })
    .from(domainTable)
    .where(and(...conditions))
    .limit(20);

  return res;
}

export async function getCategoriesByIds(slugs: string[]) {
  if (slugs.length === 0) return [];

  return db
    .selectDistinct({
      id: domainTable.slug,
      label: domainTable.name,
    })
    .from(domainTable)
    .where(inArray(domainTable.slug, slugs));
}
