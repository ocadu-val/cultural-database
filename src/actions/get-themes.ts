"use server";

import { db } from "@/server/db";
import { themeTable } from "@/server/db/schema";
import { isNotNull, ilike, or, and, inArray } from "drizzle-orm";

export async function getThemes(search?: string) {
  const conditions = [isNotNull(themeTable.name)];

  if (search && search.trim() !== "") {
    conditions.push(or(ilike(themeTable.name, `%${search}%`), ilike(themeTable.slug, `%${search}%`))!);
  }

  const res = await db
    .selectDistinct({
      id: themeTable.slug,
      label: themeTable.name,
    })
    .from(themeTable)
    .where(and(...conditions))
    .limit(20);

  return res;
}

export async function getThemesByIds(slugs: string[]) {
  if (slugs.length === 0) return [];

  return db
    .selectDistinct({
      id: themeTable.slug,
      label: themeTable.name,
    })
    .from(themeTable)
    .where(inArray(themeTable.slug, slugs));
}
