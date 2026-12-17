"use server";

import { db } from "@/server/db";
import { themeTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getThemes() {
  const res = db
    .select({
      id: themeTable.id,
      slug: themeTable.slug,
      name: themeTable.name,
    })
    .from(themeTable)
    .orderBy(asc(themeTable.name));

  return res;
}
