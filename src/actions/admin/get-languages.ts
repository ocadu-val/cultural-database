"use server";

import { db } from "@/server/db";
import { languageTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getLanguages() {
  const res = db
    .select({
      id: languageTable.id,
      slug: languageTable.slug,
      name: languageTable.name,
    })
    .from(languageTable)
    .orderBy(asc(languageTable.name));

  return res;
}
